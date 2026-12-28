//
//  Loom.metal — 前向 PBR + 边线 + ID 拾取 + 合成（05 §5）
//  坐标：内部 mm，右手系，Z 向上；深度 reverse-Z（近 1，远 0）
//
#include <metal_stdlib>
using namespace metal;

struct FrameUniforms {
  float4x4 viewProj;
  float4   cameraPos;    // xyz
  float4   lightDir;     // 指向光源
  float4   lightColor;   // xyz + intensity
  float4   fillDir;
  float4   fillColor;
  float2   viewport;
  float    exposure;     // 线性曝光倍率
  float    ambient;
  uint     selectedId;   // 全局面 ID（bodyId*65536 + face），0 = 无
  uint     pad0;
  uint     pad1;
  uint     pad2;
};

struct DrawUniforms {
  float4 baseColor;      // sRGB rgb + opacity
  float  metallic;
  float  roughness;
  uint   selectedFace;   // 本体内面序号，0 = 无
  uint   faceIdBase;     // bodyId * 65536
};

struct LineUniforms {
  float4 color;          // 线性 rgb + alpha
  float  widthPx;
  float  selected;
  float  pad0;
  float  pad1;
};

// MARK: - 数学

static inline float3 srgbToLinear(float3 c) {
  return pow(max(c, float3(0.0)), float3(2.2));
}

static inline float3 acesFilm(float3 x) {
  const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

static inline float distributionGGX(float NdotH, float roughness) {
  float a = roughness * roughness;
  float a2 = a * a;
  float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / max(M_PI_F * d * d, 1e-6);
}

static inline float geometrySmith(float NdotV, float NdotL, float roughness) {
  float r = roughness + 1.0;
  float k = (r * r) / 8.0;
  float gv = NdotV / (NdotV * (1.0 - k) + k);
  float gl = NdotL / (NdotL * (1.0 - k) + k);
  return gv * gl;
}

static inline float3 fresnelSchlick(float cosTheta, float3 F0) {
  return F0 + (1.0 - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
}

static inline float3 shadePBR(float3 N, float3 V, float3 L, float3 radiance,
                             float3 albedo, float metallic, float roughness, float3 F0) {
  float3 H = normalize(V + L);
  float NdotL = max(dot(N, L), 0.0);
  float NdotV = max(dot(N, V), 1e-4);
  float NdotH = max(dot(N, H), 0.0);
  float HdotV = max(dot(H, V), 0.0);

  float D = distributionGGX(NdotH, roughness);
  float G = geometrySmith(NdotV, NdotL, roughness);
  float3 F = fresnelSchlick(HdotV, F0);
  float3 spec = (D * G * F) / max(4.0 * NdotV * NdotL, 1e-4);
  float3 kd = (float3(1.0) - F) * (1.0 - metallic);
  float3 diffuse = kd * albedo / M_PI_F;
  return (diffuse + spec) * radiance * NdotL;
}

// MARK: - 实体

// 属性类型必须是 float3（packed_float3 不能用于 [[attribute]]）；
// 28 B 的交错布局由 MTLVertexDescriptor 描述，与这里无关。
struct SolidVertexIn {
  float3 position [[attribute(0)]];
  float3 normal   [[attribute(1)]];
  uint   face     [[attribute(2)]];
};

struct SolidVertexOut {
  float4 position [[position]];
  float3 normal;
  float3 worldPos;
  uint   face [[flat]];
};

vertex SolidVertexOut solid_vertex(SolidVertexIn in [[stage_in]],
                                   constant FrameUniforms &frame [[buffer(1)]]) {
  SolidVertexOut out;
  out.position = frame.viewProj * float4(in.position, 1.0);
  out.normal = in.normal;
  out.worldPos = in.position;
  out.face = in.face;
  return out;
}

fragment float4 solid_fragment(SolidVertexOut in [[stage_in]],
                               bool frontFacing [[front_facing]],
                               constant FrameUniforms &frame [[buffer(0)]],
                               constant DrawUniforms &draw [[buffer(1)]]) {
  float3 N = normalize(in.normal);
  if (!frontFacing) N = -N;
  float3 V = normalize(frame.cameraPos.xyz - in.worldPos);

  float3 baseSRGB = draw.baseColor.rgb;
  bool selected = (draw.selectedFace != 0u) && (in.face == draw.selectedFace);
  if (selected) {
    baseSRGB = mix(baseSRGB, float3(0.24, 0.36, 1.0), 0.42);
  }
  float3 albedo = srgbToLinear(baseSRGB);
  float metallic = clamp(draw.metallic, 0.0, 1.0);
  float roughness = clamp(draw.roughness, 0.04, 1.0);
  float3 F0 = mix(float3(0.04), albedo, metallic);

  float3 color = float3(0.0);
  color += shadePBR(N, V, normalize(frame.lightDir.xyz),
                    frame.lightColor.rgb * frame.lightColor.w, albedo, metallic, roughness, F0);
  color += shadePBR(N, V, normalize(frame.fillDir.xyz),
                    frame.fillColor.rgb * frame.fillColor.w, albedo, metallic, roughness, F0);

  // 半球环境近似，代替 M0 尚未接入的 HDRI 预滤波（05 §5.3 / 07 §4.1）
  float hemi = clamp(N.z * 0.5 + 0.5, 0.0, 1.0);
  float3 ambient = mix(float3(0.26, 0.27, 0.29), float3(0.62, 0.64, 0.70), hemi);
  color += ambient * albedo * frame.ambient * (1.0 - metallic * 0.55);

  // 选中面加一点自发光，保证逆光也看得见
  if (selected) color += float3(0.04, 0.06, 0.16);

  return float4(color, draw.baseColor.a);
}

// MARK: - ID 拾取

struct IdOut {
  float4 position [[position]];
  uint   id [[flat]];
};

vertex IdOut id_vertex(SolidVertexIn in [[stage_in]],
                       constant FrameUniforms &frame [[buffer(1)]],
                       constant DrawUniforms &draw [[buffer(2)]]) {
  IdOut out;
  out.position = frame.viewProj * float4(in.position, 1.0);
  out.id = draw.faceIdBase + in.face;
  return out;
}

fragment uint id_fragment(IdOut in [[stage_in]]) {
  return in.id;
}

// MARK: - 边线（屏幕空间扩宽 + 解析 AA）

struct EdgeSegment {
  packed_float3 p0;
  packed_float3 p1;
  uint          flags;   // bit0 sharp, bit1 boundary
};

struct LineOut {
  float4 position [[position]];
  float2 uv;             // y ∈ [-0.5, 0.5]，单位 = 线宽
  uint   flags [[flat]];
};

vertex LineOut line_vertex(uint vid [[vertex_id]],
                           uint iid [[instance_id]],
                           device const EdgeSegment *segments [[buffer(0)]],
                           constant FrameUniforms &frame [[buffer(1)]],
                           constant LineUniforms &line [[buffer(2)]]) {
  const EdgeSegment seg = segments[iid];

  float4 c0 = frame.viewProj * float4(float3(seg.p0), 1.0);
  float4 c1 = frame.viewProj * float4(float3(seg.p1), 1.0);

  LineOut out;
  out.flags = seg.flags;

  // 端点在相机后方：整段退化，交给光栅化丢弃
  if (c0.w <= 1e-5 || c1.w <= 1e-5) {
    out.position = float4(0.0, 0.0, -1.0, 1.0);
    out.uv = float2(0.0);
    return out;
  }

  const float2 halfViewport = frame.viewport * 0.5;
  float2 s0 = (c0.xy / c0.w * 0.5 + 0.5) * frame.viewport;
  float2 s1 = (c1.xy / c1.w * 0.5 + 0.5) * frame.viewport;
  float2 dir = s1 - s0;
  float len = length(dir);
  if (len < 1e-4) {
    out.position = float4(0.0, 0.0, -1.0, 1.0);
    out.uv = float2(0.0);
    return out;
  }
  float2 nrm = float2(-dir.y, dir.x) / len;

  // 6 顶点 → 2 三角形，覆盖宽度 line.widthPx 的屏幕空间四边形
  int lookup[6] = {0, 1, 2, 2, 1, 3};
  int corner = lookup[vid];
  float t = (corner >= 2) ? 1.0 : 0.0;
  float side = ((corner == 1) || (corner == 3)) ? 1.0 : -1.0;

  float4 clip = mix(c0, c1, t);
  float2 offsetPx = nrm * side * (line.widthPx * 0.5);
  clip.xy += (offsetPx / halfViewport) * clip.w;

  // reverse-Z：z 变大 = 更近；把线轻微拉向相机，避免与面共面闪烁
  clip.z += 0.00025 * clip.w;

  out.position = clip;
  out.uv = float2(t, side * 0.5);
  return out;
}

fragment float4 line_fragment(LineOut in [[stage_in]],
                              constant LineUniforms &line [[buffer(2)]]) {
  float d = abs(in.uv.y);
  float aa = max(fwidth(in.uv.y), 1e-4);
  float alpha = 1.0 - smoothstep(0.5 - aa * 1.5, 0.5 + aa * 0.5, d);
  if (alpha <= 0.001) discard_fragment();

  float3 rgb = line.color.rgb;
  if ((in.flags & 1u) == 0u) {
    rgb = mix(rgb, float3(0.30, 0.31, 0.33), 0.45);  // 光滑边更浅
  }
  float a = line.color.a * alpha;
  if ((in.flags & 2u) != 0u) a *= 0.85;
  return float4(rgb, a);
}

// MARK: - 合成

vertex float4 composite_vertex(uint vid [[vertex_id]]) {
  float2 pos[3] = {float2(-1.0, -1.0), float2(3.0, -1.0), float2(-1.0, 3.0)};
  return float4(pos[vid], 0.0, 1.0);
}

fragment float4 composite_fragment(float4 position [[position]],
                                   constant FrameUniforms &frame [[buffer(0)]],
                                   texture2d<float> hdr [[texture(0)]],
                                   texture2d<uint> ids [[texture(1)]]) {
  const uint2 px = uint2(position.xy);
  const uint2 maxPx = uint2(uint(frame.viewport.x), uint(frame.viewport.y)) - 1u;
  const uint2 uv = min(px, maxPx);

  uint id = ids.read(uv).r;
  float3 hdrColor = hdr.read(uv).rgb;

  float2 ndc = float2(position.xy) / frame.viewport;
  // 画布渐变与 UI token 一致：#F1F1F1 → #E7E7E7
  float3 top = srgbToLinear(float3(0.945, 0.945, 0.945));
  float3 bottom = srgbToLinear(float3(0.906, 0.906, 0.906));
  float3 background = mix(bottom, top, clamp(1.0 - ndc.y, 0.0, 1.0));

  float3 shaded = acesFilm(hdrColor * frame.exposure);
  bool covered = id != 0u;
  float3 color = covered ? shaded : background;

  // 选中描边：ID 边缘检测（05 §5.5）
  if (frame.selectedId != 0u) {
    const int2 offsets[4] = {int2(1, 0), int2(-1, 0), int2(0, 1), int2(0, -1)};
    bool edge = false;
    for (int i = 0; i < 4; ++i) {
      int2 n = int2(uv) + offsets[i];
      n = clamp(n, int2(0), int2(maxPx));
      uint nid = ids.read(uint2(n)).r;
      if (nid != id && (nid == frame.selectedId || id == frame.selectedId)) {
        edge = true;
        break;
      }
    }
    if (edge) {
      color = mix(color, float3(0.16, 0.30, 1.0), 0.85);
    }
  }

  return float4(color, 1.0);
}

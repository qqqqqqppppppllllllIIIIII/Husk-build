// cad/kernel/occt_kernel.cpp — OCCT 适配：基本体、布尔、三角化、度量
#include "cad/kernel/occt_kernel.h"

#include <cstdio>

#define LOOM_TRACE(...) std::fprintf(stderr, __VA_ARGS__)

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <sstream>
#include <unordered_map>
#include <vector>

#include <BRepAdaptor_Curve.hxx>
#include <BRepAlgoAPI_Common.hxx>
#include <BRepAlgoAPI_Cut.hxx>
#include <BRepAlgoAPI_Fuse.hxx>
#include <BRepBndLib.hxx>
#include <BRepBuilderAPI_Copy.hxx>
#include <BRepCheck_Analyzer.hxx>
#include <BRepGProp.hxx>
#include <BRepMesh_IncrementalMesh.hxx>
#include <BRepPrimAPI_MakeBox.hxx>
#include <BRepPrimAPI_MakeCone.hxx>
#include <BRepPrimAPI_MakeCylinder.hxx>
#include <BRepPrimAPI_MakeSphere.hxx>
#include <BRep_Tool.hxx>
#include <Bnd_Box.hxx>
#include <GCPnts_TangentialDeflection.hxx>
#include <GProp_GProps.hxx>
#include <Poly_Triangulation.hxx>
#include <ShapeUpgrade_UnifySameDomain.hxx>
#include <Standard_Failure.hxx>
#include <Standard_Version.hxx>
#include <TopExp.hxx>
#include <TopExp_Explorer.hxx>
#include <TopTools_IndexedDataMapOfShapeListOfShape.hxx>
#include <TopoDS.hxx>
#include <TopoDS_Edge.hxx>
#include <TopoDS_Face.hxx>
#include <gp_Ax1.hxx>
#include <gp_Ax2.hxx>
#include <gp_Dir.hxx>
#include <gp_Pnt.hxx>
#include <gp_Trsf.hxx>
#include <gp_Vec.hxx>

namespace cad {
namespace {

gp_Pnt toPnt(const Vec3& v) { return gp_Pnt(v.x, v.y, v.z); }

gp_Dir toDir(const Dir3& d) {
  gp_Dir dir(d.x, d.y, d.z);
  return dir;
}

gp_Ax2 toAx2(const Axis3& a) {
  return gp_Ax2(toPnt(a.origin), toDir(a.direction), toDir(a.xDirection));
}

Bounds boundsOf(const TopoDS_Shape& shape) {
  Bounds b;
  if (shape.IsNull()) return b;
  Bnd_Box box;
  BRepBndLib::Add(shape, box);
  if (box.IsVoid()) return b;
  Standard_Real xmin = 0, ymin = 0, zmin = 0, xmax = 0, ymax = 0, zmax = 0;
  box.Get(xmin, ymin, zmin, xmax, ymax, zmax);
  b.min = Vec3{xmin, ymin, zmin};
  b.max = Vec3{xmax, ymax, zmax};
  b.valid = true;
  return b;
}

double volumeOf(const TopoDS_Shape& shape) {
  if (shape.IsNull()) return 0.0;
  GProp_GProps props;
  BRepGProp::VolumeProperties(shape, props);
  const double v = props.Mass();
  return std::isfinite(v) ? v : 0.0;
}

std::uint32_t countOf(const TopoDS_Shape& shape, TopAbs_ShapeEnum type) {
  std::uint32_t n = 0;
  for (TopExp_Explorer ex(shape, type); ex.More(); ex.Next()) ++n;
  return n;
}

bool isValid(const TopoDS_Shape& shape) {
  if (shape.IsNull()) return false;
  BRepCheck_Analyzer analyzer(shape, Standard_True);
  return analyzer.IsValid() == Standard_True;
}

// 合并共面/共线：#4 通用后处理链（02 §6.1 第 4 步）
TopoDS_Shape unify(const TopoDS_Shape& shape) {
  if (shape.IsNull()) return shape;
  ShapeUpgrade_UnifySameDomain unifier(shape, Standard_True, Standard_True, Standard_False);
  unifier.Build();
  const TopoDS_Shape& s = unifier.Shape();
  return s.IsNull() ? shape : s;
}

struct WeldKey {
  std::int64_t x, y, z;
  bool operator==(const WeldKey& o) const { return x == o.x && y == o.y && z == o.z; }
};

struct WeldHash {
  std::size_t operator()(const WeldKey& k) const {
    std::size_t h = static_cast<std::size_t>(k.x) * 73856093u;
    h ^= static_cast<std::size_t>(k.y) * 19349663u;
    h ^= static_cast<std::size_t>(k.z) * 83492791u;
    return h;
  }
};

WeldKey quantize(double x, double y, double z) {
  // 1e-4 mm 量化：同面内焊接，跨面不焊接（保留 FaceId 与硬边）
  const double s = 1e4;
  return WeldKey{static_cast<std::int64_t>(std::llround(x * s)),
                 static_cast<std::int64_t>(std::llround(y * s)),
                 static_cast<std::int64_t>(std::llround(z * s))};
}

}  // namespace

void OcctKernel::initialize() {
  static bool done = false;
  if (done) return;
  done = true;
  // iOS 不安装 OCCT 信号处理，保留系统崩溃上报（02 §5.1）
  // 预热一次基本体，摊掉首帧尖峰
  try {
    BRepPrimAPI_MakeBox warm(gp_Pnt(0, 0, 0), 1.0, 1.0, 1.0);
    (void)warm.Shape();
  } catch (const Standard_Failure&) {
    // 预热失败不影响后续操作
  }
}

std::string OcctKernel::version() {
#if defined(OCC_VERSION_COMPLETE)
  return std::string(OCC_VERSION_COMPLETE);
#else
  std::ostringstream os;
  os << OCC_VERSION_MAJOR << '.' << OCC_VERSION_MINOR << '.' << OCC_VERSION_MAINTENANCE;
  return os.str();
#endif
}

Result<TopoDS_Shape> OcctKernel::box(const BoxDesc& desc) const {
  if (!(desc.dx > 10 * Precision::kLength) || !(desc.dy > 10 * Precision::kLength) ||
      !(desc.dz > 10 * Precision::kLength)) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::invalidArgument, "长方体尺寸无效", "dx/dy/dz 必须大于 1e-3 mm"));
  }
  try {
    LOOM_TRACE("[K] box:build\n");
    BRepPrimAPI_MakeBox maker(toAx2(desc.frame), desc.dx, desc.dy, desc.dz);
    maker.Build();
    if (!maker.IsDone()) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::internal, "长方体创建失败"));
    }
    return Result<TopoDS_Shape>::ok(maker.Shape());
  } catch (const Standard_Failure& f) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::internal, "长方体创建异常", f.GetMessageString()));
  }
}

Result<TopoDS_Shape> OcctKernel::cylinder(const CylinderDesc& desc) const {
  if (!(desc.radius > Precision::kLength) || !(desc.height > Precision::kLength)) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::invalidArgument, "圆柱参数无效", "半径与高度必须为正"));
  }
  if (!(desc.sweepAngle > Precision::kAngle) || desc.sweepAngle > 6.283185307179586 + 1e-12) {
    return Result<TopoDS_Shape>::fail(makeError(ErrorCode::invalidArgument, "扫掠角无效"));
  }
  try {
    BRepPrimAPI_MakeCylinder maker(toAx2(desc.axis), desc.radius, desc.height, desc.sweepAngle);
    maker.Build();
    if (!maker.IsDone()) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::internal, "圆柱创建失败"));
    }
    return Result<TopoDS_Shape>::ok(maker.Shape());
  } catch (const Standard_Failure& f) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::internal, "圆柱创建异常", f.GetMessageString()));
  }
}

Result<TopoDS_Shape> OcctKernel::sphere(const SphereDesc& desc) const {
  if (!(desc.radius > Precision::kLength)) {
    return Result<TopoDS_Shape>::fail(makeError(ErrorCode::invalidArgument, "球半径无效"));
  }
  try {
    BRepPrimAPI_MakeSphere maker(toPnt(desc.center), desc.radius);
    maker.Build();
    if (!maker.IsDone()) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::internal, "球创建失败"));
    }
    return Result<TopoDS_Shape>::ok(maker.Shape());
  } catch (const Standard_Failure& f) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::internal, "球创建异常", f.GetMessageString()));
  }
}

Result<TopoDS_Shape> OcctKernel::cone(const ConeDesc& desc) const {
  if (!(desc.height > Precision::kLength)) {
    return Result<TopoDS_Shape>::fail(makeError(ErrorCode::invalidArgument, "圆锥高度无效"));
  }
  if (std::abs(desc.radiusTop - desc.radiusBottom) < Precision::kLength) {
    CylinderDesc cyl;
    cyl.axis = desc.axis;
    cyl.radius = desc.radiusBottom;
    cyl.height = desc.height;
    return cylinder(cyl);
  }
  try {
    BRepPrimAPI_MakeCone maker(toAx2(desc.axis), desc.radiusBottom, desc.radiusTop, desc.height);
    maker.Build();
    if (!maker.IsDone()) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::internal, "圆锥创建失败"));
    }
    return Result<TopoDS_Shape>::ok(maker.Shape());
  } catch (const Standard_Failure& f) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::internal, "圆锥创建异常", f.GetMessageString()));
  }
}

Result<TopoDS_Shape> OcctKernel::boolean(const TopoDS_Shape& target,
                                         const TopoDS_Shape& tool,
                                         BooleanKind kind) const {
  if (target.IsNull() || tool.IsNull()) {
    return Result<TopoDS_Shape>::fail(makeError(ErrorCode::invalidArgument, "布尔输入为空"));
  }
  const Bounds tb = boundsOf(target);
  const Bounds ub = boundsOf(tool);
  Bounds merged;
  merged.min = Vec3{std::min(tb.min.x, ub.min.x), std::min(tb.min.y, ub.min.y),
                    std::min(tb.min.z, ub.min.z)};
  merged.max = Vec3{std::max(tb.max.x, ub.max.x), std::max(tb.max.y, ub.max.y),
                    std::max(tb.max.z, ub.max.z)};
  merged.valid = tb.valid && ub.valid;
  const double fuzzy = Precision::fuzzyFor(merged);

  try {
    TopoDS_Shape raw;
    switch (kind) {
      case BooleanKind::fuse: {
        BRepAlgoAPI_Fuse algo(target, tool);
        algo.SetFuzzyValue(fuzzy);
        algo.SetNonDestructive(Standard_True);
        algo.Build();
        if (!algo.IsDone() || algo.HasErrors()) {
          std::ostringstream detail;
          detail << "fuse failed fuzzy=" << fuzzy;
          return Result<TopoDS_Shape>::fail(
              makeError(ErrorCode::booleanFailed, "并集失败", detail.str()));
        }
        raw = algo.Shape();
        break;
      }
      case BooleanKind::cut: {
        BRepAlgoAPI_Cut algo(target, tool);
        algo.SetFuzzyValue(fuzzy);
        algo.SetNonDestructive(Standard_True);
        algo.Build();
        if (!algo.IsDone() || algo.HasErrors()) {
          return Result<TopoDS_Shape>::fail(makeError(ErrorCode::booleanFailed, "差集失败"));
        }
        raw = algo.Shape();
        break;
      }
      case BooleanKind::common: {
        BRepAlgoAPI_Common algo(target, tool);
        algo.SetFuzzyValue(fuzzy);
        algo.SetNonDestructive(Standard_True);
        algo.Build();
        if (!algo.IsDone() || algo.HasErrors()) {
          return Result<TopoDS_Shape>::fail(makeError(ErrorCode::booleanFailed, "交集失败"));
        }
        raw = algo.Shape();
        break;
      }
      default:
        return Result<TopoDS_Shape>::fail(
            makeError(ErrorCode::unsupported, "布尔类型无效"));
    }

    if (raw.IsNull()) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::emptyResult, "布尔结果为空"));
    }

    TopoDS_Shape simplified = unify(raw);
    if (!isValid(simplified)) {
      // 合并可能引入问题：退回未合并结果并给出诊断
      if (!isValid(raw)) {
        return Result<TopoDS_Shape>::fail(makeError(ErrorCode::invalidTopology, "布尔结果拓扑无效"));
      }
      simplified = raw;
    }
    if (volumeOf(simplified) < 1e-6) {
      return Result<TopoDS_Shape>::fail(makeError(ErrorCode::degenerate, "布尔结果体积过小"));
    }
    return Result<TopoDS_Shape>::ok(simplified);
  } catch (const Standard_Failure& f) {
    return Result<TopoDS_Shape>::fail(
        makeError(ErrorCode::booleanFailed, "布尔运算异常", f.GetMessageString()));
  }
}

BodyProperties OcctKernel::properties(const TopoDS_Shape& shape) {
  BodyProperties p;
  if (shape.IsNull()) return p;
  LOOM_TRACE("[K] props:bounds\n");
  p.bounds = boundsOf(shape);
  LOOM_TRACE("[K] props:volume\n");
  p.volume = volumeOf(shape);
  LOOM_TRACE("[K] props:faces\n");
  p.faceCount = countOf(shape, TopAbs_FACE);
  p.edgeCount = countOf(shape, TopAbs_EDGE);
  LOOM_TRACE("[K] props:valid\n");
  p.valid = isValid(shape);
  LOOM_TRACE("[K] props:done\n");
  p.closed = shape.Closed() == Standard_True;
  return p;
}

Result<MeshData> OcctKernel::tessellate(const TopoDS_Shape& shape,
                                        const TessellationParams& params) {
  if (shape.IsNull()) {
    return Result<MeshData>::fail(makeError(ErrorCode::invalidArgument, "三角化输入为空"));
  }

  MeshData mesh;
  try {
    // 剖分是写操作：必须先取独立拓扑副本（02 §5.8 注）
    BRepBuilderAPI_Copy copier(shape, Standard_False, Standard_False);
    if (!copier.IsDone()) {
      return Result<MeshData>::fail(makeError(ErrorCode::internal, "拓扑复制失败"));
    }
    TopoDS_Shape work = copier.Shape();

    BRepMesh_IncrementalMesh mesher(work, params.linearDeflection, Standard_False,
                                    params.angularDeflection, params.parallel);
    mesher.Perform();

    std::uint32_t faceOrdinal = 0;

    for (TopExp_Explorer ex(work, TopAbs_FACE); ex.More(); ex.Next(), ++faceOrdinal) {
      const TopoDS_Face face = TopoDS::Face(ex.Current());
      TopLoc_Location loc;
      const Handle(Poly_Triangulation) tri = BRep_Tool::Triangulation(face, loc);
      if (tri.IsNull() || tri->NbTriangles() < 1) continue;

      const gp_Trsf trsf = loc.Transformation();
      const bool reversed = (face.Orientation() == TopAbs_REVERSED);

      FaceRange range;
      range.face = static_cast<FaceId>(faceOrdinal + 1);
      range.vertexOffset = static_cast<std::uint32_t>(mesh.positions.size() / 3);
      range.indexOffset = static_cast<std::uint32_t>(mesh.indices.size());

      const std::uint32_t baseVertex = range.vertexOffset;
      std::unordered_map<WeldKey, std::uint32_t, WeldHash> weld;
      weld.reserve(static_cast<std::size_t>(tri->NbNodes()) * 2);

      auto vertexFor = [&](const gp_Pnt& p) -> std::uint32_t {
        const gp_Pnt w = p.Transformed(trsf);
        const WeldKey key = quantize(w.X(), w.Y(), w.Z());
        auto it = weld.find(key);
        if (it != weld.end()) return it->second;
        const std::uint32_t idx = static_cast<std::uint32_t>(mesh.positions.size() / 3);
        mesh.positions.push_back(static_cast<float>(w.X()));
        mesh.positions.push_back(static_cast<float>(w.Y()));
        mesh.positions.push_back(static_cast<float>(w.Z()));
        mesh.normals.push_back(0.0f);
        mesh.normals.push_back(0.0f);
        mesh.normals.push_back(0.0f);
        mesh.faceIndices.push_back(faceOrdinal + 1);
        weld.emplace(key, idx);
        return idx;
      };

      for (Standard_Integer t = 1; t <= tri->NbTriangles(); ++t) {
        const Poly_Triangle& ptri = tri->Triangle(t);
        const Standard_Integer i1 = ptri.Value(1);
        const Standard_Integer i2 = ptri.Value(2);
        const Standard_Integer i3 = ptri.Value(3);
        const gp_Pnt p1 = tri->Node(i1);
        const gp_Pnt p2 = tri->Node(i2);
        const gp_Pnt p3 = tri->Node(i3);

        gp_Vec e1(p1, p2);
        gp_Vec e2(p1, p3);
        gp_Vec n = e1.Crossed(e2);
        if (n.SquareMagnitude() < 1e-20) continue;  // 退化三角形
        n.Normalize();
        if (reversed) n.Reverse();

        const std::uint32_t a = vertexFor(p1);
        const std::uint32_t b = vertexFor(p2);
        const std::uint32_t c = vertexFor(p3);
        if (a == b || b == c || a == c) continue;

        if (reversed) {
          mesh.indices.push_back(a);
          mesh.indices.push_back(c);
          mesh.indices.push_back(b);
        } else {
          mesh.indices.push_back(a);
          mesh.indices.push_back(b);
          mesh.indices.push_back(c);
        }

        const gp_XYZ& nxyz = n.XYZ();
        for (std::uint32_t v : {a, b, c}) {
          const std::size_t o = static_cast<std::size_t>(v) * 3;
          mesh.normals[o + 0] += static_cast<float>(nxyz.X());
          mesh.normals[o + 1] += static_cast<float>(nxyz.Y());
          mesh.normals[o + 2] += static_cast<float>(nxyz.Z());
        }
      }

      // 归一化（面内平滑，面间因不焊接而保持硬边）
      for (std::size_t v = range.vertexOffset; v < mesh.positions.size() / 3; ++v) {
        const std::size_t o = v * 3;
        const double nx = mesh.normals[o + 0];
        const double ny = mesh.normals[o + 1];
        const double nz = mesh.normals[o + 2];
        const double len = std::sqrt(nx * nx + ny * ny + nz * nz);
        if (len > 1e-12) {
          mesh.normals[o + 0] = static_cast<float>(nx / len);
          mesh.normals[o + 1] = static_cast<float>(ny / len);
          mesh.normals[o + 2] = static_cast<float>(nz / len);
        } else {
          mesh.normals[o + 0] = 0.0f;
          mesh.normals[o + 1] = 0.0f;
          mesh.normals[o + 2] = 1.0f;
        }
      }

      range.vertexCount = static_cast<std::uint32_t>(mesh.positions.size() / 3) - range.vertexOffset;
      range.indexCount = static_cast<std::uint32_t>(mesh.indices.size()) - range.indexOffset;
      if (range.indexCount > 0) mesh.faces.push_back(range);
    }

    if (mesh.indices.empty()) {
      return Result<MeshData>::fail(makeError(ErrorCode::emptyResult, "三角化结果为空"));
    }

    if (params.includeEdges) {
      TopTools_IndexedDataMapOfShapeListOfShape edgeFaces;
      TopExp::MapShapesAndAncestors(work, TopAbs_EDGE, TopAbs_FACE, edgeFaces);

      for (Standard_Integer i = 1; i <= edgeFaces.Extent(); ++i) {
        const TopoDS_Edge edge = TopoDS::Edge(edgeFaces.FindKey(i));
        if (BRep_Tool::Degenerated(edge)) continue;

        BRepAdaptor_Curve curve(edge);
        GCPnts_TangentialDeflection discret(curve, params.angularDeflection,
                                            params.linearDeflection, 2);
        if (discret.NbPoints() < 2) continue;

        std::vector<double> pts;
        pts.reserve(static_cast<std::size_t>(discret.NbPoints()) * 3);
        for (Standard_Integer k = 1; k <= discret.NbPoints(); ++k) {
          const gp_Pnt p = discret.Value(k);
          pts.push_back(p.X());
          pts.push_back(p.Y());
          pts.push_back(p.Z());
        }

        const TopTools_ListOfShape& adjacent = edgeFaces.FindFromIndex(i);
        const bool boundary = adjacent.Extent() != 2;

        EdgePolyline line;
        line.edge = static_cast<EdgeId>(i);
        line.sharp = boundary;
        line.segmentOffset = static_cast<std::uint32_t>(mesh.edgeFlags.size());
        line.segmentCount = static_cast<std::uint32_t>(pts.size() / 3 - 1);

        for (std::size_t k = 0; k + 5 < pts.size(); k += 3) {
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 0]));
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 1]));
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 2]));
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 3]));
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 4]));
          mesh.edgeSegments.push_back(static_cast<float>(pts[k + 5]));
          mesh.edgeFlags.push_back(boundary ? 3 : 1);
        }
        mesh.edges.push_back(line);
      }
    }

    return Result<MeshData>::ok(std::move(mesh));
  } catch (const Standard_Failure& f) {
    return Result<MeshData>::fail(
        makeError(ErrorCode::internal, "三角化异常", f.GetMessageString()));
  }
}

}  // namespace cad

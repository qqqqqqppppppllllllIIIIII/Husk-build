// cad/mesh.h — 三角化输出（渲染缓存，不是几何真值；02 §5.8 / 05 §3）
#pragma once

#include <cstdint>
#include <vector>

#include "cad/types.h"

namespace cad {

struct TessellationParams {
  double linearDeflection  = 0.08;   // mm，预览档
  double angularDeflection = 0.35;   // rad
  bool   parallel          = false;  // 默认关：保证跨设备一致
  bool   computeNormals    = true;
  bool   includeEdges      = true;
};

struct FaceRange {
  FaceId face = 0;
  std::uint32_t vertexOffset = 0;
  std::uint32_t vertexCount  = 0;
  std::uint32_t indexOffset  = 0;
  std::uint32_t indexCount   = 0;
  std::uint8_t  surfaceKind  = 0;
};

struct EdgePolyline {
  EdgeId edge = 0;
  bool   sharp = false;                   // 非两面相邻（边界/轮廓）
  std::uint32_t segmentOffset = 0;        // 在 edgeSegments 中的线段偏移
  std::uint32_t segmentCount  = 0;
};

// 顶点布局与渲染层一致：position(3f) + normal(3f) + faceIndex(1u) = 28 B
struct MeshData {
  std::vector<float> positions;
  std::vector<float> normals;
  std::vector<std::uint32_t> indices;
  std::vector<std::uint32_t> faceIndices;   // 每个顶点所属面序号（1 起，0 = 无）
  std::vector<FaceRange> faces;

  // 边：直接展开成线段对（每段 2 点 6 float），flags 与之一一对应
  std::vector<float> edgeSegments;
  std::vector<std::uint8_t> edgeFlags;      // bit0 sharp, bit1 boundary
  std::vector<EdgePolyline> edges;          // 保留折线信息，供后续拾取

  std::uint64_t revision = 0;
  std::uint64_t sourceShapeHash = 0;

  std::size_t vertexCount() const { return positions.size() / 3; }
  std::size_t triangleCount() const { return indices.size() / 3; }
  std::size_t segmentCount() const { return edgeSegments.size() / 6; }
};

}  // namespace cad

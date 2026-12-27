// cad/document.h — 文档、实体表与不可变快照（02 §5.2 / 06 §2）
#pragma once

#include <cstdint>
#include <string>
#include <vector>

#include <TopoDS_Shape.hxx>

#include "cad/kernel/occt_kernel.h"
#include "cad/types.h"

namespace cad {

struct BodyRef {
  BodyId id = 0;
  std::uint32_t faceCount = 0;
  double volume = 0.0;
  bool valid = false;
};

struct BodyRecord {
  BodyId id = 0;
  std::string name;
  TopoDS_Shape shape;                 // 只读：发布后不再修改
  Vec3 baseColor{0.82, 0.84, 0.86};
  double metallic = 0.0;
  double roughness = 0.42;
  bool visible = true;
};

struct BodyMeta {
  BodyId id = 0;
  std::string name;
  Vec3 baseColor;
  double metallic = 0.0;
  double roughness = 0.42;
  double volume = 0.0;
  std::uint32_t faceCount = 0;
  std::uint32_t edgeCount = 0;
  Bounds bounds;
  bool valid = false;
  bool visible = true;
};

// 撤销/重做保存的最小状态：TopoDS_Shape 是引用计数句柄且发布后只读，
// 因此整表复制等价于「内容寻址几何快照」的最薄实现（02 §9.2）。
struct DocumentState {
  std::vector<BodyRecord> bodies;
  BodyId nextBodyId = 1;
};

struct DocumentSnapshot {
  std::uint64_t revision = 0;
  std::vector<BodyMeta> bodies;
  Bounds sceneBounds;
};

DocumentSnapshot makeSnapshot(const DocumentState& state, std::uint64_t revision);

const BodyRecord* findBody(const DocumentState& state, BodyId id);

}  // namespace cad

// cad/kernel/occt_kernel.h — 唯一允许 include OCCT 的适配层（02 §2、§6）
#pragma once

#include <string>

#include <TopoDS_Shape.hxx>

#include "cad/mesh.h"
#include "cad/precision.h"
#include "cad/types.h"

namespace cad {

struct BoxDesc {
  Axis3  frame;
  double dx = 0.0, dy = 0.0, dz = 0.0;
};

struct CylinderDesc {
  Axis3  axis;
  double radius = 0.0;
  double height = 0.0;
  double sweepAngle = 6.283185307179586;
};

struct SphereDesc {
  Vec3   center;
  double radius = 0.0;
};

struct ConeDesc {
  Axis3  axis;
  double radiusBottom = 0.0;
  double radiusTop = 0.0;
  double height = 0.0;
};

enum class BooleanKind : std::uint8_t { fuse = 0, cut = 1, common = 2, newBody = 3 };

struct BodyProperties {
  double volume = 0.0;
  Bounds bounds;
  std::uint32_t faceCount = 0;
  std::uint32_t edgeCount = 0;
  bool valid  = false;
  bool closed = false;
};

class OcctKernel {
 public:
  // 进程内只调用一次：关信号处理、初始化单位、预热算法
  static void initialize();
  static std::string version();

  Result<TopoDS_Shape> box(const BoxDesc& desc) const;
  Result<TopoDS_Shape> cylinder(const CylinderDesc& desc) const;
  Result<TopoDS_Shape> sphere(const SphereDesc& desc) const;
  Result<TopoDS_Shape> cone(const ConeDesc& desc) const;

  Result<TopoDS_Shape> boolean(const TopoDS_Shape& target,
                               const TopoDS_Shape& tool,
                               BooleanKind kind) const;

  static BodyProperties properties(const TopoDS_Shape& shape);
  static Result<MeshData> tessellate(const TopoDS_Shape& shape,
                                     const TessellationParams& params);
};

}  // namespace cad

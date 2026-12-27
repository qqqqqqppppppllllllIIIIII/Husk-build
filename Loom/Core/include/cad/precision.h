// cad/precision.h — 全项目唯一精度口径（02 §3）
#pragma once

#include <algorithm>
#include <cmath>

#include "cad/types.h"

namespace cad {

struct Precision {
  static constexpr double kLength    = 1e-4;  // mm，建模线性容差
  static constexpr double kAngle     = 1e-6;  // rad
  static constexpr double kMinLength = 1e-6;  // 退化判定
  static constexpr double kRelative  = 1e-9;

  static double diagonal(const Bounds& b) {
    if (!b.valid) return 0.0;
    const double dx = b.max.x - b.min.x;
    const double dy = b.max.y - b.min.y;
    const double dz = b.max.z - b.min.z;
    return std::sqrt(dx * dx + dy * dy + dz * dz);
  }

  // 布尔 fuzzy = max(1e-4, bboxDiag * 1e-7)
  static double fuzzyFor(const Bounds& b) {
    return std::max(kLength, diagonal(b) * 1e-7);
  }

  // 三角化线性偏差按包围盒缩放
  static double linearFor(const Bounds& b) {
    const double d = diagonal(b);
    if (d <= 0.0) return 0.08;
    return std::clamp(d * 2e-4, 0.005, 0.15);
  }
};

}  // namespace cad

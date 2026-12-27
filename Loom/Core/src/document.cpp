#include "cad/document.h"

#include <algorithm>
#include <cmath>

namespace cad {

const BodyRecord* findBody(const DocumentState& state, BodyId id) {
  for (const BodyRecord& b : state.bodies) {
    if (b.id == id) return &b;
  }
  return nullptr;
}

DocumentSnapshot makeSnapshot(const DocumentState& state, std::uint64_t revision) {
  DocumentSnapshot snapshot;
  snapshot.revision = revision;
  snapshot.bodies.reserve(state.bodies.size());

  bool any = false;
  Vec3 lo{0, 0, 0};
  Vec3 hi{0, 0, 0};

  for (const BodyRecord& b : state.bodies) {
    const BodyProperties props = OcctKernel::properties(b.shape);
    BodyMeta meta;
    meta.id = b.id;
    meta.name = b.name;
    meta.baseColor = b.baseColor;
    meta.metallic = b.metallic;
    meta.roughness = b.roughness;
    meta.volume = props.volume;
    meta.faceCount = props.faceCount;
    meta.edgeCount = props.edgeCount;
    meta.bounds = props.bounds;
    meta.valid = props.valid;
    meta.visible = b.visible;
    snapshot.bodies.push_back(meta);

    if (props.bounds.valid) {
      if (!any) {
        lo = props.bounds.min;
        hi = props.bounds.max;
        any = true;
      } else {
        lo = Vec3{std::min(lo.x, props.bounds.min.x), std::min(lo.y, props.bounds.min.y),
                  std::min(lo.z, props.bounds.min.z)};
        hi = Vec3{std::max(hi.x, props.bounds.max.x), std::max(hi.y, props.bounds.max.y),
                  std::max(hi.z, props.bounds.max.z)};
      }
    }
  }

  if (any) {
    snapshot.sceneBounds.min = lo;
    snapshot.sceneBounds.max = hi;
    snapshot.sceneBounds.valid = true;
  }
  return snapshot;
}

}  // namespace cad

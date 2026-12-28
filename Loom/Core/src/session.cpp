#include "cad/session.h"

#include <algorithm>
#include <cstdio>
#include <utility>

namespace cad {
namespace {

std::string bodyName(std::size_t index, const char* kind) {
  return std::string(kind) + " " + std::to_string(index);
}

}  // namespace

ModelingSession::ModelingSession(const SessionConfig& config)
    : config_(config), stack_(config.undoLimit == 0 ? 1 : config.undoLimit) {
  OcctKernel::initialize();
}

ModelingSession::~ModelingSession() = default;

std::unique_ptr<ModelingSession> ModelingSession::create(const SessionConfig& config) {
  return std::unique_ptr<ModelingSession>(new ModelingSession(config));
}

Result<BodyRef> ModelingSession::addPrimitive(const char* label, const std::string& name,
                                              const std::function<Result<TopoDS_Shape>()>& build) {
  std::lock_guard<std::mutex> guard(mutex_);
  const DocumentState before = state_;

  std::fprintf(stderr, "[S] addPrimitive:build\n");
  Result<TopoDS_Shape> built = build();
  if (!built) {
    return Result<BodyRef>::fail(built.error());
  }

  std::fprintf(stderr, "[S] addPrimitive:properties\n");
  const BodyProperties props = OcctKernel::properties(built.value());
  std::fprintf(stderr, "[S] addPrimitive:push\n");
  if (!props.valid) {
    return Result<BodyRef>::fail(makeError(ErrorCode::invalidTopology, "生成的实体拓扑无效"));
  }

  BodyRecord record;
  record.id = state_.nextBodyId++;
  record.name = name;
  record.shape = built.value();
  record.baseColor = Vec3{0.82, 0.84, 0.86};
  record.metallic = 0.0;
  record.roughness = 0.42;
  record.visible = true;
  state_.bodies.push_back(record);

  ++revision_;
  snapshotCache_.reset();
  stack_.push(label, before, state_);

  BodyRef ref;
  ref.id = record.id;
  ref.faceCount = props.faceCount;
  ref.volume = props.volume;
  ref.valid = props.valid;
  return Result<BodyRef>::ok(ref);
}

Result<BodyRef> ModelingSession::addBox(const BoxDesc& desc) {
  const std::string name = bodyName(state_.bodies.size() + 1, "长方体");
  return addPrimitive("长方体", name, [this, desc]() { return kernel_.box(desc); });
}

Result<BodyRef> ModelingSession::addCylinder(const CylinderDesc& desc) {
  const std::string name = bodyName(state_.bodies.size() + 1, "圆柱");
  return addPrimitive("圆柱", name, [this, desc]() { return kernel_.cylinder(desc); });
}

Result<BodyRef> ModelingSession::addSphere(const SphereDesc& desc) {
  const std::string name = bodyName(state_.bodies.size() + 1, "球");
  return addPrimitive("球", name, [this, desc]() { return kernel_.sphere(desc); });
}

Result<BodyRef> ModelingSession::addCone(const ConeDesc& desc) {
  const std::string name = bodyName(state_.bodies.size() + 1, "圆锥");
  return addPrimitive("圆锥", name, [this, desc]() { return kernel_.cone(desc); });
}

Result<BodyRef> ModelingSession::booleanOp(BooleanKind kind, BodyId target, BodyId tool,
                                           bool keepTool) {
  std::lock_guard<std::mutex> guard(mutex_);
  if (kind == BooleanKind::newBody) {
    return Result<BodyRef>::fail(makeError(ErrorCode::invalidArgument, "布尔类型无效"));
  }
  const BodyRecord* targetRecord = findBody(state_, target);
  const BodyRecord* toolRecord = findBody(state_, tool);
  if (targetRecord == nullptr || toolRecord == nullptr) {
    return Result<BodyRef>::fail(makeError(ErrorCode::notFound, "找不到布尔运算实体"));
  }
  if (target == tool) {
    return Result<BodyRef>::fail(makeError(ErrorCode::invalidArgument, "布尔运算不能自引用"));
  }

  const DocumentState before = state_;

  Result<TopoDS_Shape> result = kernel_.boolean(targetRecord->shape, toolRecord->shape, kind);
  if (!result) {
    return Result<BodyRef>::fail(result.error());
  }

  const BodyProperties props = OcctKernel::properties(result.value());

  // 失败原子：校验通过后才替换（02 §6.1）
  for (BodyRecord& b : state_.bodies) {
    if (b.id == target) {
      b.shape = result.value();
      break;
    }
  }
  if (!keepTool) {
    state_.bodies.erase(std::remove_if(state_.bodies.begin(), state_.bodies.end(),
                                       [tool](const BodyRecord& b) { return b.id == tool; }),
                        state_.bodies.end());
  }

  ++revision_;
  snapshotCache_.reset();
  stack_.push(kind == BooleanKind::fuse    ? "并集"
              : kind == BooleanKind::cut   ? "差集"
                                           : "交集",
              before, state_);

  BodyRef ref;
  ref.id = target;
  ref.faceCount = props.faceCount;
  ref.volume = props.volume;
  ref.valid = props.valid;
  return Result<BodyRef>::ok(ref);
}

Result<void> ModelingSession::undo() {
  std::lock_guard<std::mutex> guard(mutex_);
  if (!stack_.undo(state_)) {
    return Result<void>::fail(makeError(ErrorCode::notFound, "没有可撤销的命令"));
  }
  ++revision_;
  snapshotCache_.reset();
  return Result<void>::ok();
}

Result<void> ModelingSession::redo() {
  std::lock_guard<std::mutex> guard(mutex_);
  if (!stack_.redo(state_)) {
    return Result<void>::fail(makeError(ErrorCode::notFound, "没有可重做的命令"));
  }
  ++revision_;
  snapshotCache_.reset();
  return Result<void>::ok();
}

bool ModelingSession::canUndo() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return stack_.canUndo();
}

bool ModelingSession::canRedo() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return stack_.canRedo();
}

std::size_t ModelingSession::undoDepth() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return stack_.undoDepth();
}

std::size_t ModelingSession::redoDepth() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return stack_.redoDepth();
}

std::string ModelingSession::undoLabel() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return stack_.undoLabel();
}

std::shared_ptr<const DocumentSnapshot> ModelingSession::snapshot() const {
  std::lock_guard<std::mutex> guard(mutex_);
  if (!snapshotCache_) {
    snapshotCache_ = std::make_shared<const DocumentSnapshot>(makeSnapshot(state_, revision_));
  }
  return snapshotCache_;
}

Result<MeshData> ModelingSession::mesh(BodyId body, const TessellationParams& params) const {
  std::lock_guard<std::mutex> guard(mutex_);
  const BodyRecord* record = findBody(state_, body);
  if (record == nullptr) {
    return Result<MeshData>::fail(makeError(ErrorCode::notFound, "找不到实体"));
  }
  Result<MeshData> result = OcctKernel::tessellate(record->shape, params);
  if (result) {
    result.value().revision = revision_;
  }
  return result;
}

Result<BodyProperties> ModelingSession::properties(BodyId body) const {
  std::lock_guard<std::mutex> guard(mutex_);
  const BodyRecord* record = findBody(state_, body);
  if (record == nullptr) {
    return Result<BodyProperties>::fail(makeError(ErrorCode::notFound, "找不到实体"));
  }
  return Result<BodyProperties>::ok(OcctKernel::properties(record->shape));
}

std::uint64_t ModelingSession::revision() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return revision_;
}

std::size_t ModelingSession::bodyCount() const {
  std::lock_guard<std::mutex> guard(mutex_);
  return state_.bodies.size();
}

}  // namespace cad

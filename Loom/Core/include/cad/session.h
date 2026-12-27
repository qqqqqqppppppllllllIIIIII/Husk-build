// cad/session.h — 会话门面：Swift 只认它（02 §5.10）
#pragma once

#include <cstdio>
#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <vector>

#include "cad/document.h"
#include "cad/kernel/occt_kernel.h"
#include "cad/mesh.h"
#include "cad/types.h"
#include "cad/undo.h"

namespace cad {

struct SessionConfig {
  std::string documentId;
  std::uint32_t undoLimit = 100;
};

class ModelingSession {
 public:
  static std::unique_ptr<ModelingSession> create(const SessionConfig& config);
  explicit ModelingSession(const SessionConfig& config);
  ~ModelingSession();

  ModelingSession(const ModelingSession&) = delete;
  ModelingSession& operator=(const ModelingSession&) = delete;

  // —— 写操作：一次调用 = 一条撤销记录 ——
  Result<BodyRef> addBox(const BoxDesc& desc);
  Result<BodyRef> addCylinder(const CylinderDesc& desc);
  Result<BodyRef> addSphere(const SphereDesc& desc);
  Result<BodyRef> addCone(const ConeDesc& desc);
  Result<BodyRef> booleanOp(BooleanKind kind, BodyId target, BodyId tool, bool keepTool = false);

  Result<void> undo();
  Result<void> redo();

  bool canUndo() const;
  bool canRedo() const;
  std::size_t undoDepth() const;
  std::size_t redoDepth() const;
  std::string undoLabel() const;

  // —— 读操作：基于快照 ——
  std::shared_ptr<const DocumentSnapshot> snapshot() const;
  Result<MeshData> mesh(BodyId body, const TessellationParams& params) const;
  Result<BodyProperties> properties(BodyId body) const;

  std::uint64_t revision() const;
  std::size_t bodyCount() const;

 private:
  BodyRef commitBody(TopoDS_Shape shape, const std::string& name, const std::string& label,
                     DocumentState before);
  Result<BodyRef> addPrimitive(const char* label, const std::string& name,
                               const std::function<Result<TopoDS_Shape>()>& build);

  mutable std::mutex mutex_;
  SessionConfig config_;
  DocumentState state_;
  CommandStack stack_;
  OcctKernel kernel_;
  std::uint64_t revision_ = 0;
  mutable std::shared_ptr<const DocumentSnapshot> snapshotCache_;
};

}  // namespace cad

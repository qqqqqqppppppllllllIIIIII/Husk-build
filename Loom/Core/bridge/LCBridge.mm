// LCBridge.mm — ObjC++ 薄转换：CAD 错误 → NSError，模型队列串行化
#import "LCBridge.h"

#import <Foundation/Foundation.h>

#include <functional>
#include <memory>
#include <mutex>
#include <string>
#include <vector>

#include "cad/session.h"

NSErrorDomain const LCErrorDomain = @"LCErrorDomain";
NSString *const LCErrorDetailKey = @"LCErrorDetailKey";

namespace {

LCErrorCode mapErrorCode(cad::ErrorCode code) {
  switch (code) {
    case cad::ErrorCode::ok:
      return LCErrorCodeInternal;
    case cad::ErrorCode::invalidArgument:
    case cad::ErrorCode::unsupported:
      return LCErrorCodeInvalidArgument;
    case cad::ErrorCode::notFound:
      return LCErrorCodeNotFound;
    case cad::ErrorCode::emptyResult:
      return LCErrorCodeEmptyResult;
    case cad::ErrorCode::degenerate:
      return LCErrorCodeDegenerate;
    case cad::ErrorCode::booleanFailed:
    case cad::ErrorCode::filletFailed:
    case cad::ErrorCode::chamferFailed:
    case cad::ErrorCode::shellFailed:
    case cad::ErrorCode::draftFailed:
    case cad::ErrorCode::sweepFailed:
    case cad::ErrorCode::loftFailed:
    case cad::ErrorCode::selfIntersection:
      return LCErrorCodeBooleanFailed;
    case cad::ErrorCode::invalidTopology:
      return LCErrorCodeInvalidTopology;
    case cad::ErrorCode::cancelled:
      return LCErrorCodeCancelled;
    case cad::ErrorCode::ioError:
      return LCErrorCodeIO;
    default:
      return LCErrorCodeInternal;
  }
}

NSError *makeNSError(const cad::Error &error) {
  NSString *message = [NSString stringWithUTF8String:error.message.c_str()];
  if (message.length == 0) message = @"几何操作失败";
  NSString *detail = [NSString stringWithUTF8String:error.detail.c_str()];
  NSMutableDictionary *userInfo = [NSMutableDictionary dictionary];
  userInfo[NSLocalizedDescriptionKey] = message;
  if (detail.length > 0) {
    userInfo[LCErrorDetailKey] = detail;
  }
  return [NSError errorWithDomain:LCErrorDomain code:mapErrorCode(error.code) userInfo:userInfo];
}

LCBounds convertBounds(const cad::Bounds &bounds) {
  LCBounds out{0, 0, 0, 0, 0, 0, false};
  if (!bounds.valid) return out;
  out.minX = bounds.min.x;
  out.minY = bounds.min.y;
  out.minZ = bounds.min.z;
  out.maxX = bounds.max.x;
  out.maxY = bounds.max.y;
  out.maxZ = bounds.max.z;
  out.valid = true;
  return out;
}

NSData *copyFloats(const std::vector<float> &values) {
  if (values.empty()) return [NSData data];
  return [NSData dataWithBytes:values.data() length:values.size() * sizeof(float)];
}

NSData *copyUInt32(const std::vector<std::uint32_t> &values) {
  if (values.empty()) return [NSData data];
  return [NSData dataWithBytes:values.data() length:values.size() * sizeof(std::uint32_t)];
}

NSData *copyBytes(const std::vector<std::uint8_t> &values) {
  if (values.empty()) return [NSData data];
  return [NSData dataWithBytes:values.data() length:values.size()];
}

char kModelQueueKey;

// 在模型队列上同步执行。用 dispatch_sync_f + std::function，
// 避免 block 与 C++ 对象（含 ARC 指针）之间的捕获 ABI 细节。
struct ModelTask {
  std::function<cad::Error()> body;
  cad::Error result;
};

void runModelTask(void *context) {
  auto *task = static_cast<ModelTask *>(context);
  task->result = task->body();
}

template <typename Fn>
cad::Error onModelQueue(dispatch_queue_t queue, Fn &&fn) {
  if (dispatch_get_specific(&kModelQueueKey) != nullptr) {
    return fn();
  }
  ModelTask task;
  task.body = std::function<cad::Error()>(fn);
  dispatch_sync_f(queue, &task, &runModelTask);
  return task.result;
}

}  // namespace

#pragma mark - LCKernel

@implementation LCKernel {
  BOOL _started;
}

+ (instancetype)shared {
  static LCKernel *instance;
  static dispatch_once_t onceToken;
  dispatch_once(&onceToken, ^{
    instance = [[LCKernel alloc] init];
  });
  return instance;
}

- (instancetype)init {
  self = [super init];
  if (self) {
    _started = NO;
  }
  return self;
}

- (NSString *)engineVersion {
  return [NSString stringWithUTF8String:cad::OcctKernel::version().c_str()];
}

- (BOOL)startWithError:(NSError **)error {
  if (_started) return YES;
  cad::OcctKernel::initialize();
  _started = YES;
  return YES;
}

- (void)shutdown {
  _started = NO;
}

@end

#pragma mark - LCBodyInfo

@interface LCBodyInfo ()
- (instancetype)initWithMeta:(const cad::BodyMeta &)meta;
@end

@implementation LCBodyInfo

- (instancetype)initWithMeta:(const cad::BodyMeta &)meta {
  self = [super init];
  if (self) {
    _bodyId = meta.id;
    _name = [NSString stringWithUTF8String:meta.name.c_str()];
    if (_name.length == 0) _name = @"实体";
    _faceCount = meta.faceCount;
    _edgeCount = meta.edgeCount;
    _volume = meta.volume;
    _valid = meta.valid ? YES : NO;
    _visible = meta.visible ? YES : NO;
    _bounds = convertBounds(meta.bounds);
  }
  return self;
}

@end

#pragma mark - LCMeshPayload

@interface LCMeshPayload ()
- (instancetype)initWithMesh:(const cad::MeshData &)mesh;
@end

@implementation LCMeshPayload

- (instancetype)initWithMesh:(const cad::MeshData &)mesh {
  self = [super init];
  if (self) {
    _positions = copyFloats(mesh.positions);
    _normals = copyFloats(mesh.normals);
    _indices = copyUInt32(mesh.indices);
    _faceIndices = copyUInt32(mesh.faceIndices);
    _edgeSegments = copyFloats(mesh.edgeSegments);
    _edgeFlags = copyBytes(mesh.edgeFlags);
    _triangleCount = mesh.triangleCount();
    _revision = mesh.revision;
  }
  return self;
}

@end

#pragma mark - LCModelingSession

@implementation LCModelingSession {
  std::unique_ptr<cad::ModelingSession> _session;
  dispatch_queue_t _modelQueue;
}

- (nullable instancetype)initWithError:(NSError **)error {
  self = [super init];
  if (self) {
    _modelQueue = dispatch_queue_create("com.loomcad.model", DISPATCH_QUEUE_SERIAL);
    dispatch_queue_set_specific(_modelQueue, &kModelQueueKey, &kModelQueueKey, nullptr);

    cad::SessionConfig config;
    config.documentId = "loom-document";
    config.undoLimit = 100;
    _session = cad::ModelingSession::create(config);
    if (!_session) {
      if (error) *error = makeNSError(cad::makeError(cad::ErrorCode::internal, std::string("内核初始化失败")));
      return nil;
    }
  }
  return self;
}

- (void)dealloc {
  _session.reset();
}

- (nullable LCBodyInfo *)addBoxWithSizeX:(double)sizeX
                                   sizeY:(double)sizeY
                                   sizeZ:(double)sizeZ
                                 originX:(double)originX
                                 originY:(double)originY
                                 originZ:(double)originZ
                                   error:(NSError **)error {
  NSLog(@"[B] addBox enter");
  cad::Result<cad::BodyRef> result = cad::Result<cad::BodyRef>::fail(
      cad::makeError(cad::ErrorCode::internal, std::string("未执行")));
  cad::BodyMeta meta;
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error {
    NSLog(@"[B] addBox in-queue");
    cad::BoxDesc desc;
    desc.frame.origin = cad::Vec3{originX, originY, originZ};
    desc.frame.direction = cad::Dir3{0, 0, 1};
    desc.frame.xDirection = cad::Dir3{1, 0, 0};
    desc.dx = sizeX;
    desc.dy = sizeY;
    desc.dz = sizeZ;
    result = self->_session->addBox(desc);
    NSLog(@"[B] addBox session-returned ok=%d", result.isOk() ? 1 : 0);
    if (!result) return result.error();
    const cad::BodyId id = result.value().id;
    const auto snapshot = self->_session->snapshot();
    NSLog(@"[B] addBox snapshot bodies=%lu", (unsigned long)snapshot->bodies.size());
    for (const cad::BodyMeta &b : snapshot->bodies) {
      if (b.id == id) {
        meta = b;
        break;
      }
    }
    return cad::Error{};
  });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return nil;
  }
  return [[LCBodyInfo alloc] initWithMeta:meta];
}

- (nullable LCBodyInfo *)addCylinderWithRadius:(double)radius
                                        height:(double)height
                                       originX:(double)originX
                                       originY:(double)originY
                                       originZ:(double)originZ
                                         error:(NSError **)error {
  cad::BodyMeta meta;
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error {
    cad::CylinderDesc desc;
    desc.axis.origin = cad::Vec3{originX, originY, originZ};
    desc.axis.direction = cad::Dir3{0, 0, 1};
    desc.axis.xDirection = cad::Dir3{1, 0, 0};
    desc.radius = radius;
    desc.height = height;
    cad::Result<cad::BodyRef> result = self->_session->addCylinder(desc);
    if (!result) return result.error();
    const cad::BodyId id = result.value().id;
    const auto snapshot = self->_session->snapshot();
    for (const cad::BodyMeta &b : snapshot->bodies) {
      if (b.id == id) {
        meta = b;
        break;
      }
    }
    return cad::Error{};
  });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return nil;
  }
  return [[LCBodyInfo alloc] initWithMeta:meta];
}

- (nullable LCBodyInfo *)booleanWithKind:(LCBooleanKind)kind
                                  target:(uint64_t)target
                                    tool:(uint64_t)tool
                                keepTool:(BOOL)keepTool
                                   error:(NSError **)error {
  cad::BodyMeta meta;
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error {
    cad::BooleanKind k = cad::BooleanKind::fuse;
    switch (kind) {
      case LCBooleanKindFuse: k = cad::BooleanKind::fuse; break;
      case LCBooleanKindCut: k = cad::BooleanKind::cut; break;
      case LCBooleanKindCommon: k = cad::BooleanKind::common; break;
    }
    cad::Result<cad::BodyRef> result =
        self->_session->booleanOp(k, static_cast<cad::BodyId>(target),
                                  static_cast<cad::BodyId>(tool), keepTool == YES);
    if (!result) return result.error();
    const cad::BodyId id = result.value().id;
    const auto snapshot = self->_session->snapshot();
    for (const cad::BodyMeta &b : snapshot->bodies) {
      if (b.id == id) {
        meta = b;
        break;
      }
    }
    return cad::Error{};
  });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return nil;
  }
  return [[LCBodyInfo alloc] initWithMeta:meta];
}

- (BOOL)undoWithError:(NSError **)error {
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error { return _session->undo().error(); });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return NO;
  }
  return YES;
}

- (BOOL)redoWithError:(NSError **)error {
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error { return _session->redo().error(); });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return NO;
  }
  return YES;
}

- (BOOL)canUndo {
  BOOL value = NO;
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    value = self->_session->canUndo() ? YES : NO;
    return cad::Error{};
  });
  return value;
}

- (BOOL)canRedo {
  BOOL value = NO;
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    value = self->_session->canRedo() ? YES : NO;
    return cad::Error{};
  });
  return value;
}

- (NSUInteger)undoDepth {
  NSUInteger value = 0;
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    value = self->_session->undoDepth();
    return cad::Error{};
  });
  return value;
}

- (NSUInteger)redoDepth {
  NSUInteger value = 0;
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    value = self->_session->redoDepth();
    return cad::Error{};
  });
  return value;
}

- (NSString *)undoLabel {
  NSString *label = @"";
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    label = [NSString stringWithUTF8String:self->_session->undoLabel().c_str()];
    return cad::Error{};
  });
  return label;
}

- (NSArray<LCBodyInfo *> *)bodies {
  NSMutableArray<LCBodyInfo *> *items = [NSMutableArray array];
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    const auto snapshot = self->_session->snapshot();
    for (const cad::BodyMeta &b : snapshot->bodies) {
      [items addObject:[[LCBodyInfo alloc] initWithMeta:b]];
    }
    return cad::Error{};
  });
  return items;
}

- (nullable LCBodyInfo *)bodyInfoWithId:(uint64_t)bodyId {
  LCBodyInfo *found = nil;
  onModelQueue(_modelQueue, [&]() -> cad::Error {
    const auto snapshot = self->_session->snapshot();
    for (const cad::BodyMeta &b : snapshot->bodies) {
      if (b.id == static_cast<cad::BodyId>(bodyId)) {
        found = [[LCBodyInfo alloc] initWithMeta:b];
        break;
      }
    }
    return cad::Error{};
  });
  return found;
}

- (nullable LCMeshPayload *)meshBody:(uint64_t)bodyId
                    linearDeflection:(double)linearDeflection
                   angularDeflection:(double)angularDeflection
                               error:(NSError **)error {
  cad::Result<cad::MeshData> result = cad::Result<cad::MeshData>::fail(
      cad::makeError(cad::ErrorCode::internal, std::string("未执行")));
  const cad::Error err = onModelQueue(_modelQueue, [&]() -> cad::Error {
    cad::TessellationParams params;
    params.linearDeflection = linearDeflection;
    params.angularDeflection = angularDeflection;
    params.includeEdges = true;
    params.computeNormals = true;
    result = self->_session->mesh(static_cast<cad::BodyId>(bodyId), params);
    return result.isOk() ? cad::Error{} : result.error();
  });
  if (err.code != cad::ErrorCode::ok) {
    if (error) *error = makeNSError(err);
    return nil;
  }
  return [[LCMeshPayload alloc] initWithMesh:result.value()];
}

@end

// LCBridge.h — 唯一的 ObjC++ 边界（02 §10）：OCCT 类型不出现在这里
#import <Foundation/Foundation.h>
#import <stdbool.h>

NS_ASSUME_NONNULL_BEGIN

FOUNDATION_EXPORT NSErrorDomain const LCErrorDomain;
FOUNDATION_EXPORT NSString *const LCErrorDetailKey;

typedef NS_ERROR_ENUM(LCErrorDomain, LCErrorCode){
    LCErrorCodeInvalidArgument = 1,
    LCErrorCodeNotFound,
    LCErrorCodeEmptyResult,
    LCErrorCodeDegenerate,
    LCErrorCodeBooleanFailed,
    LCErrorCodeInvalidTopology,
    LCErrorCodeCancelled,
    LCErrorCodeIO,
    LCErrorCodeInternal,
};

typedef struct LCBounds {
  double minX;
  double minY;
  double minZ;
  double maxX;
  double maxY;
  double maxZ;
  bool valid;
} LCBounds;

typedef NS_ENUM(NSInteger, LCBooleanKind) {
  LCBooleanKindFuse = 0,
  LCBooleanKindCut = 1,
  LCBooleanKindCommon = 2,
};

NS_SWIFT_NAME(CADKernel)
@interface LCKernel : NSObject

@property (class, nonatomic, readonly) LCKernel *shared;
@property (nonatomic, readonly) NSString *engineVersion;

- (BOOL)startWithError:(NSError **)error;
- (void)shutdown;

@end

NS_SWIFT_NAME(BodyInfo)
@interface LCBodyInfo : NSObject

@property (nonatomic, readonly) uint64_t bodyId;
@property (nonatomic, copy, readonly) NSString *name;
@property (nonatomic, readonly) NSUInteger faceCount;
@property (nonatomic, readonly) NSUInteger edgeCount;
@property (nonatomic, readonly) double volume;
@property (nonatomic, readonly) BOOL valid;
@property (nonatomic, readonly) BOOL visible;
@property (nonatomic, readonly) LCBounds bounds;

@end

NS_SWIFT_NAME(MeshPayload)
@interface LCMeshPayload : NSObject

@property (nonatomic, strong, readonly) NSData *positions;      // float32 xyz
@property (nonatomic, strong, readonly) NSData *normals;        // float32 xyz
@property (nonatomic, strong, readonly) NSData *indices;        // uint32
@property (nonatomic, strong, readonly) NSData *faceIndices;    // uint32 per vertex
@property (nonatomic, strong, readonly) NSData *edgeSegments;   // float32 每段 2 点
@property (nonatomic, strong, readonly) NSData *edgeFlags;      // uint8 每段
@property (nonatomic, readonly) NSUInteger triangleCount;
@property (nonatomic, readonly) uint64_t revision;

@end

NS_SWIFT_NAME(ModelingSession)
@interface LCModelingSession : NSObject

- (nullable instancetype)initWithError:(NSError **)error;

- (nullable LCBodyInfo *)addBoxWithSizeX:(double)sizeX
                                   sizeY:(double)sizeY
                                   sizeZ:(double)sizeZ
                                 originX:(double)originX
                                 originY:(double)originY
                                 originZ:(double)originZ
                                   error:(NSError **)error;

- (nullable LCBodyInfo *)addCylinderWithRadius:(double)radius
                                        height:(double)height
                                       originX:(double)originX
                                       originY:(double)originY
                                       originZ:(double)originZ
                                         error:(NSError **)error;

- (nullable LCBodyInfo *)booleanWithKind:(LCBooleanKind)kind
                                  target:(uint64_t)target
                                    tool:(uint64_t)tool
                                keepTool:(BOOL)keepTool
                                   error:(NSError **)error;

- (BOOL)undoWithError:(NSError **)error;
- (BOOL)redoWithError:(NSError **)error;

- (BOOL)canUndo;
- (BOOL)canRedo;
- (NSUInteger)undoDepth;
- (NSUInteger)redoDepth;
- (NSString *)undoLabel;

- (NSArray<LCBodyInfo *> *)bodies;
- (nullable LCBodyInfo *)bodyInfoWithId:(uint64_t)bodyId;

- (nullable LCMeshPayload *)meshBody:(uint64_t)bodyId
                    linearDeflection:(double)linearDeflection
                   angularDeflection:(double)angularDeflection
                               error:(NSError **)error;

@end

NS_ASSUME_NONNULL_END

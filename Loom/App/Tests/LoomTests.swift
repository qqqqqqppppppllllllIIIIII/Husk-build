import XCTest
import simd
@testable import Loom

/// 桥接 + 内核断言（02 §12）：几何正确性在内核层验证，不进 UI 层
final class KernelTests: XCTestCase {
  override func setUpWithError() throws {
    try CADKernel.shared.start()
  }

  func testKernelVersionAvailable() {
    XCTAssertFalse(CADKernel.shared.engineVersion.isEmpty)
  }

  func testBoxVolumeAndValidity() throws {
    let session = try ModelingSession()
    let box = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                 originX: 0, originY: 0, originZ: 0)
    XCTAssertEqual(box.volume, 72_000, accuracy: 1e-6 * 72_000)
    XCTAssertTrue(box.valid)
    XCTAssertEqual(box.faceCount, 6)
  }

  func testCylinderVolume() throws {
    let session = try ModelingSession()
    let cylinder = try session.addCylinder(withRadius: 5, height: 40,
                                           originX: 0, originY: 0, originZ: 0)
    XCTAssertEqual(cylinder.volume, Double.pi * 25 * 40, accuracy: 1e-4 * Double.pi * 25 * 40)
  }

  func testTessellationProducesRenderableMesh() throws {
    let session = try ModelingSession()
    let box = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                 originX: 0, originY: 0, originZ: 0)
    let mesh = try session.meshBody(box.bodyId, linearDeflection: 0.05, angularDeflection: 0.35)

    XCTAssertGreaterThan(mesh.triangleCount, 0)
    XCTAssertEqual(mesh.normals.count, mesh.positions.count)
    XCTAssertEqual(mesh.faceIndices.count, mesh.positions.count / 12)  // 3 float/顶点
    XCTAssertGreaterThan(mesh.edgeSegments.count, 0)
    XCTAssertEqual(mesh.edgeFlags.count, mesh.edgeSegments.count / 24)  // 6 float/段
  }

  func testBooleanFuseAndUndoRedo() throws {
    let session = try ModelingSession()
    let box = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                 originX: 0, originY: 0, originZ: 0)
    let cylinder = try session.addCylinder(withRadius: 5, height: 40,
                                           originX: 30, originY: 20, originZ: -5)
    let kind = LCBooleanKind(rawValue: 0)!  // fuse
    let fused = try session.boolean(with: kind, target: box.bodyId,
                                    tool: cylinder.bodyId, keepTool: false)

    XCTAssertGreaterThan(fused.volume, box.volume)
    XCTAssertTrue(fused.valid)
    XCTAssertEqual(session.bodies().count, 1)

    try session.undo()
    XCTAssertEqual(session.bodies().count, 2)
    let restored = session.bodies().first { $0.bodyId == box.bodyId }
    XCTAssertEqual(restored?.volume ?? 0, 72_000, accuracy: 1e-6 * 72_000)

    try session.redo()
    XCTAssertEqual(session.bodies().count, 1)

    try session.undo()
    try session.undo()
    let remaining = session.bodies()
    XCTAssertEqual(remaining.count, 1)
    XCTAssertEqual(remaining.first?.volume ?? 0, 72_000, accuracy: 1e-6 * 72_000)
    XCTAssertTrue(session.canRedo())
  }

  func testCutCreatesThroughHole() throws {
    let session = try ModelingSession()
    let box = try session.addBox(withSizeX: 60, sizeY: 40, sizeZ: 30,
                                 originX: 0, originY: 0, originZ: 0)
    let cylinder = try session.addCylinder(withRadius: 5, height: 40,
                                           originX: 30, originY: 20, originZ: -5)
    let cut = try session.boolean(with: LCBooleanKind(rawValue: 1)!, target: box.bodyId,
                                  tool: cylinder.bodyId, keepTool: false)
    let expected = 72_000 - Double.pi * 25 * 30
    XCTAssertEqual(cut.volume, expected, accuracy: 1e-4 * expected)
    XCTAssertEqual(cut.faceCount, 6 + 1)
  }

  func testModelingServiceActor() async throws {
    let service = try ModelingService()
    let ref = try await service.addBox(size: SIMD3<Double>(10, 10, 10), origin: .zero)
    XCTAssertEqual(ref.volume, 1_000, accuracy: 1e-6)

    let mesh = try await service.mesh(ref.id, quality: .preview)
    XCTAssertFalse(mesh.isEmpty)
    XCTAssertEqual(mesh.normals.count, mesh.positions.count)
    XCTAssertEqual(mesh.faceIndices.count, mesh.vertexCount)

    let bodies = await service.bodies()
    XCTAssertEqual(bodies.count, 1)
    let canUndo = await service.canUndo
    XCTAssertTrue(canUndo)
    try await service.undo()
    let after = await service.bodies()
    XCTAssertTrue(after.isEmpty)
  }
}

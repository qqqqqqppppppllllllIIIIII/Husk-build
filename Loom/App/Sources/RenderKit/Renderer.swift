import Foundation
import Metal
import MetalKit
import QuartzCore
import simd

// MARK: - Uniform 布局（与 Loom.metal 一一对应）

struct FrameUniforms {
  var viewProj = matrix_identity_float4x4
  var cameraPos = SIMD4<Float>(0, 0, 0, 1)
  var lightDir = SIMD4<Float>(0, 0, 1, 0)
  var lightColor = SIMD4<Float>(1, 1, 1, 2.4)
  var fillDir = SIMD4<Float>(0, 0, 1, 0)
  var fillColor = SIMD4<Float>(1, 1, 1, 0.55)
  var viewport = SIMD2<Float>(1, 1)
  var exposure: Float = 1
  var ambient: Float = 0.55
  var selectedId: UInt32 = 0
  var pad0: UInt32 = 0
  var pad1: UInt32 = 0
  var pad2: UInt32 = 0
}

struct DrawUniforms {
  var baseColor = SIMD4<Float>(0.82, 0.84, 0.86, 1)
  var metallic: Float = 0
  var roughness: Float = 0.42
  var selectedFace: UInt32 = 0
  var faceIdBase: UInt32 = 0
}

struct LineUniforms {
  var color = SIMD4<Float>(0.16, 0.17, 0.19, 0.92)
  var widthPx: Float = 1.2
  var selected: Float = 0
  var pad0: Float = 0
  var pad1: Float = 0
}

/// Metal 渲染器：前向 PBR + 边线 + ID 拾取 + 合成（05 §2 帧图的 M0 子集）
final class Renderer: NSObject, MTKViewDelegate {
  struct BodyDraw {
    let id: BodyID
    var material: MaterialPreset
    var vertexBuffer: MTLBuffer?
    var indexBuffer: MTLBuffer?
    var indexCount: Int = 0
    var edgeBuffer: MTLBuffer?
    var edgeCount: Int = 0
    var meshRevision: UInt64 = 0
  }

  let device: MTLDevice
  let queue: MTLCommandQueue
  let camera = CameraController()

  private(set) var pipelineError: String?
  private var solidPipeline: MTLRenderPipelineState?
  private var linePipeline: MTLRenderPipelineState?
  private var idPipeline: MTLRenderPipelineState?
  private var compositePipeline: MTLRenderPipelineState?
  private var solidDepth: MTLDepthStencilState?
  private var lineDepth: MTLDepthStencilState?
  private var idDepthState: MTLDepthStencilState?

  private var msaaColor: MTLTexture?
  private var msaaDepth: MTLTexture?
  private var hdrColor: MTLTexture?
  private var idColor: MTLTexture?
  private var idDepth: MTLTexture?

  private var sampleCount = 4
  private var targetSize = CGSize.zero
  private var lastTime: CFTimeInterval = 0

  /// MTKView 的 draw 在渲染线程，SwiftUI 在主线程序列改场景：全部共享状态用同一把锁串行化
  private let stateLock = NSLock()
  private(set) var draws: [BodyDraw] = []
  private(set) var selection: Selection?
  private var environment = EnvironmentState()

  func setEnvironment(_ value: EnvironmentState) {
    stateLock.lock(); environment = value; stateLock.unlock()
  }

  func readCamera() -> CameraState {
    stateLock.lock(); defer { stateLock.unlock() }
    return camera.state
  }

  func mutateCamera(_ body: (CameraController) -> Void) {
    stateLock.lock(); defer { stateLock.unlock() }
    body(camera)
  }

  override init() {
    guard let device = MTLCreateSystemDefaultDevice(), let queue = device.makeCommandQueue() else {
      fatalError("Metal 不可用")
    }
    self.device = device
    self.queue = queue
    self.sampleCount = device.supportsTextureSampleCount(4) ? 4 : 2
    super.init()
    buildPipelines()
  }

  // MARK: - 管线

  private func buildPipelines() {
    guard let library = device.makeDefaultLibrary() else {
      pipelineError = "找不到 Metal 默认库（Loom.metal 未编译）"
      return
    }

    let solidDesc = MTLRenderPipelineDescriptor()
    solidDesc.label = "psoSolid"
    solidDesc.vertexFunction = library.makeFunction(name: "solid_vertex")
    solidDesc.fragmentFunction = library.makeFunction(name: "solid_fragment")
    solidDesc.vertexDescriptor = Renderer.solidVertexDescriptor()
    solidDesc.colorAttachments[0].pixelFormat = .rgba16Float
    solidDesc.depthAttachmentPixelFormat = .depth32Float
    solidDesc.rasterSampleCount = sampleCount

    let lineDesc = MTLRenderPipelineDescriptor()
    lineDesc.label = "psoLine"
    lineDesc.vertexFunction = library.makeFunction(name: "line_vertex")
    lineDesc.fragmentFunction = library.makeFunction(name: "line_fragment")
    lineDesc.colorAttachments[0].pixelFormat = .rgba16Float
    lineDesc.depthAttachmentPixelFormat = .depth32Float
    lineDesc.rasterSampleCount = sampleCount
    let blend = lineDesc.colorAttachments[0]!
    blend.isBlendingEnabled = true
    blend.sourceRGBBlendFactor = .sourceAlpha
    blend.destinationRGBBlendFactor = .oneMinusSourceAlpha
    blend.sourceAlphaBlendFactor = .one
    blend.destinationAlphaBlendFactor = .oneMinusSourceAlpha

    let idDesc = MTLRenderPipelineDescriptor()
    idDesc.label = "psoID"
    idDesc.vertexFunction = library.makeFunction(name: "id_vertex")
    idDesc.fragmentFunction = library.makeFunction(name: "id_fragment")
    idDesc.vertexDescriptor = Renderer.solidVertexDescriptor()
    idDesc.colorAttachments[0].pixelFormat = .r32Uint
    idDesc.depthAttachmentPixelFormat = .depth32Float
    idDesc.rasterSampleCount = 1

    let compositeDesc = MTLRenderPipelineDescriptor()
    compositeDesc.label = "psoComposite"
    compositeDesc.vertexFunction = library.makeFunction(name: "composite_vertex")
    compositeDesc.fragmentFunction = library.makeFunction(name: "composite_fragment")
    compositeDesc.colorAttachments[0].pixelFormat = .bgra8Unorm_srgb

    do {
      solidPipeline = try device.makeRenderPipelineState(descriptor: solidDesc)
      linePipeline = try device.makeRenderPipelineState(descriptor: lineDesc)
      idPipeline = try device.makeRenderPipelineState(descriptor: idDesc)
      compositePipeline = try device.makeRenderPipelineState(descriptor: compositeDesc)
    } catch {
      pipelineError = "渲染管线创建失败：\(error.localizedDescription)"
      return
    }

    let solidDS = MTLDepthStencilDescriptor()
    solidDS.depthCompareFunction = .greater
    solidDS.isDepthWriteEnabled = true
    solidDepth = device.makeDepthStencilState(descriptor: solidDS)

    let lineDS = MTLDepthStencilDescriptor()
    lineDS.depthCompareFunction = .greaterEqual
    lineDS.isDepthWriteEnabled = false
    lineDepth = device.makeDepthStencilState(descriptor: lineDS)

    let idDS = MTLDepthStencilDescriptor()
    idDS.depthCompareFunction = .greater
    idDS.isDepthWriteEnabled = true
    idDepthState = device.makeDepthStencilState(descriptor: idDS)
  }

  static func solidVertexDescriptor() -> MTLVertexDescriptor {
    let descriptor = MTLVertexDescriptor()
    descriptor.attributes[0].format = .float3
    descriptor.attributes[0].offset = 0
    descriptor.attributes[0].bufferIndex = 0
    descriptor.attributes[1].format = .float3
    descriptor.attributes[1].offset = 12
    descriptor.attributes[1].bufferIndex = 0
    descriptor.attributes[2].format = .uint
    descriptor.attributes[2].offset = 24
    descriptor.attributes[2].bufferIndex = 0
    descriptor.layouts[0].stride = 28
    return descriptor
  }

  // MARK: - 场景

  func update(meshes: [BodyID: MeshSnapshot],
              materials: [BodyID: MaterialPreset],
              selection: Selection?) {
    stateLock.lock()
    defer { stateLock.unlock() }
    self.selection = selection

    var updated: [BodyDraw] = []
    updated.reserveCapacity(meshes.count)

    for (bodyID, mesh) in meshes.sorted(by: { $0.key < $1.key }) {
      var draw = draws.first { $0.id == bodyID } ?? BodyDraw(id: bodyID,
                                                            material: materials[bodyID] ?? MaterialLibrary.default)
      draw.material = materials[bodyID] ?? MaterialLibrary.default

      if draw.meshRevision != mesh.revision || draw.vertexBuffer == nil {
        draw.meshRevision = mesh.revision
        draw.vertexBuffer = makeSolidBuffer(mesh)
        draw.indexBuffer = makeIndexBuffer(mesh)
        draw.indexCount = mesh.indices.count
        draw.edgeBuffer = makeEdgeBuffer(mesh)
        draw.edgeCount = mesh.segmentCount
      }
      updated.append(draw)
    }
    draws = updated
  }

  /// 顶点交错：pos(3f) + nrm(3f) + face(uint) = 28 B
  private func makeSolidBuffer(_ mesh: MeshSnapshot) -> MTLBuffer? {
    let count = mesh.vertexCount
    guard count > 0 else { return nil }
    var words = [UInt32](repeating: 0, count: count * 7)
    for i in 0..<count {
      let base = i * 7
      words[base + 0] = mesh.positions[i * 3 + 0].bitPattern
      words[base + 1] = mesh.positions[i * 3 + 1].bitPattern
      words[base + 2] = mesh.positions[i * 3 + 2].bitPattern
      let n = i * 3
      if mesh.normals.count >= n + 3 {
        words[base + 3] = mesh.normals[n + 0].bitPattern
        words[base + 4] = mesh.normals[n + 1].bitPattern
        words[base + 5] = mesh.normals[n + 2].bitPattern
      } else {
        words[base + 5] = Float(1).bitPattern
      }
      words[base + 6] = mesh.faceIndices.count > i ? mesh.faceIndices[i] : 0
    }
    return device.makeBuffer(bytes: words, length: count * 28, options: .storageModeShared)
  }

  private func makeIndexBuffer(_ mesh: MeshSnapshot) -> MTLBuffer? {
    guard !mesh.indices.isEmpty else { return nil }
    return device.makeBuffer(bytes: mesh.indices,
                             length: mesh.indices.count * MemoryLayout<UInt32>.size,
                             options: .storageModeShared)
  }

  /// 线段交错：p0(3f) + p1(3f) + flags(uint) = 28 B
  private func makeEdgeBuffer(_ mesh: MeshSnapshot) -> MTLBuffer? {
    let count = mesh.segmentCount
    guard count > 0 else { return nil }
    var words = [UInt32](repeating: 0, count: count * 7)
    for s in 0..<count {
      let base = s * 7
      for k in 0..<6 {
        words[base + k] = mesh.edgeSegments[s * 6 + k].bitPattern
      }
      words[base + 6] = mesh.edgeFlags.count > s ? UInt32(mesh.edgeFlags[s]) : 1
    }
    return device.makeBuffer(bytes: words, length: count * 28, options: .storageModeShared)
  }

  // MARK: - 目标

  private func ensureTargets(width: Int, height: Int) {
    if Int(targetSize.width) == width, Int(targetSize.height) == height, msaaColor != nil {
      return
    }
    targetSize = CGSize(width: width, height: height)

    // MSAA 纹理必须是 .type2DMultisample（type2D + sampleCount>1 会被 Metal 拒绝）
    let msaaColorDesc = MTLTextureDescriptor()
    msaaColorDesc.textureType = .type2DMultisample
    msaaColorDesc.pixelFormat = .rgba16Float
    msaaColorDesc.width = width
    msaaColorDesc.height = height
    msaaColorDesc.usage = [.renderTarget]
    msaaColorDesc.storageMode = .private
    msaaColorDesc.sampleCount = sampleCount
    msaaColor = device.makeTexture(descriptor: msaaColorDesc)

    let colorDesc = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba16Float,
                                                             width: width, height: height,
                                                             mipmapped: false)
    colorDesc.usage = [.renderTarget, .shaderRead]
    colorDesc.storageMode = .private
    hdrColor = device.makeTexture(descriptor: colorDesc)

    let msaaDepthDesc = MTLTextureDescriptor()
    msaaDepthDesc.textureType = .type2DMultisample
    msaaDepthDesc.pixelFormat = .depth32Float
    msaaDepthDesc.width = width
    msaaDepthDesc.height = height
    msaaDepthDesc.usage = [.renderTarget]
    msaaDepthDesc.storageMode = .private
    msaaDepthDesc.sampleCount = sampleCount
    msaaDepth = device.makeTexture(descriptor: msaaDepthDesc)

    let depthDesc = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .depth32Float,
                                                             width: width, height: height,
                                                             mipmapped: false)
    depthDesc.usage = [.renderTarget]
    depthDesc.storageMode = .private
    idDepth = device.makeTexture(descriptor: depthDesc)

    let idDesc = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .r32Uint,
                                                          width: width, height: height,
                                                          mipmapped: false)
    idDesc.usage = [.renderTarget, .shaderRead]
    idDesc.storageMode = .private
    idColor = device.makeTexture(descriptor: idDesc)
  }

  private func makeFrame(width: Int, height: Int) -> FrameUniforms {
    let aspect = Double(width) / Double(max(height, 1))
    let (view, projection) = camera.viewProjection(aspect: aspect)
    var frame = FrameUniforms()
    frame.viewProj = projection * view
    let eye = camera.eye
    frame.cameraPos = SIMD4<Float>(Float(eye.x), Float(eye.y), Float(eye.z), 1)
    frame.lightDir = SIMD4<Float>(-0.35, -0.55, 0.76, 0)
    frame.lightColor = SIMD4<Float>(1.0, 0.97, 0.92, 2.6)
    frame.fillDir = SIMD4<Float>(0.6, 0.45, 0.25, 0)
    frame.fillColor = SIMD4<Float>(0.72, 0.78, 0.92, 0.55)
    frame.viewport = SIMD2<Float>(Float(width), Float(height))
    frame.exposure = Float(camera.current.exposureMultiplier)
    frame.ambient = Float(max(0.15, min(1.5, environment.intensity)))
    frame.selectedId = selection?.globalFaceId ?? 0
    return frame
  }

  // MARK: - MTKViewDelegate

  func mtkView(_ view: MTKView, drawableSizeWillChange size: CGSize) {
    targetSize = .zero
  }

  func draw(in view: MTKView) {
    guard pipelineError == nil else { return }
    guard let drawable = view.currentDrawable else { return }
    let width = Int(view.drawableSize.width)
    let height = Int(view.drawableSize.height)
    guard width > 0, height > 0 else { return }

    ensureTargets(width: width, height: height)
    guard let msaaColor, let hdrColor, let msaaDepth, let idColor, let idDepth,
          let solidPipeline, let linePipeline, let idPipeline, let compositePipeline,
          let solidDepth, let lineDepth, let idDepthState,
          let commandBuffer = queue.makeCommandBuffer() else { return }

    stateLock.lock()
    let now = CACurrentMediaTime()
    let dt = lastTime > 0 ? now - lastTime : 1.0 / 60.0
    lastTime = now
    camera.advance(dt: min(dt, 0.25))
    var frame = makeFrame(width: width, height: height)
    let bodyList = draws
    let sel = selection
    stateLock.unlock()

    // —— Pass 4：ID 拾取（1×） ——
    let idPass = MTLRenderPassDescriptor()
    idPass.colorAttachments[0].texture = idColor
    idPass.colorAttachments[0].loadAction = .clear
    idPass.colorAttachments[0].clearColor = MTLClearColor(red: 0, green: 0, blue: 0, alpha: 0)
    idPass.colorAttachments[0].storeAction = .store
    idPass.depthAttachment.texture = idDepth
    idPass.depthAttachment.loadAction = .clear
    idPass.depthAttachment.clearDepth = 0
    idPass.depthAttachment.storeAction = .dontCare

    if let encoder = commandBuffer.makeRenderCommandEncoder(descriptor: idPass) {
      encoder.label = "ID"
      encoder.setRenderPipelineState(idPipeline)
      encoder.setDepthStencilState(idDepthState)
      encoder.setCullMode(.none)
      for body in bodyList {
        guard let vb = body.vertexBuffer, let ib = body.indexBuffer, body.indexCount > 0 else { continue }
        var draw = DrawUniforms()
        draw.faceIdBase = UInt32(truncatingIfNeeded: body.id) &* 65536
        encoder.setVertexBuffer(vb, offset: 0, index: 0)
        encoder.setVertexBytes(&frame, length: MemoryLayout<FrameUniforms>.stride, index: 1)
        encoder.setVertexBytes(&draw, length: MemoryLayout<DrawUniforms>.stride, index: 2)
        encoder.drawIndexedPrimitives(type: .triangle,
                                      indexCount: body.indexCount,
                                      indexType: .uint32,
                                      indexBuffer: ib,
                                      indexBufferOffset: 0)
      }
      encoder.endEncoding()
    }

    // —— Pass 2：实体 PBR（MSAA 4×）——
    let mainPass = MTLRenderPassDescriptor()
    mainPass.colorAttachments[0].texture = msaaColor
    mainPass.colorAttachments[0].resolveTexture = hdrColor
    mainPass.colorAttachments[0].loadAction = .clear
    mainPass.colorAttachments[0].clearColor = MTLClearColor(red: 0, green: 0, blue: 0, alpha: 0)
    mainPass.colorAttachments[0].storeAction = .multisampleResolve
    mainPass.depthAttachment.texture = msaaDepth
    mainPass.depthAttachment.loadAction = .clear
    mainPass.depthAttachment.clearDepth = 0
    mainPass.depthAttachment.storeAction = .dontCare

    if let encoder = commandBuffer.makeRenderCommandEncoder(descriptor: mainPass) {
      encoder.label = "Opaque"

      // Pass 2：实体
      encoder.setRenderPipelineState(solidPipeline)
      encoder.setDepthStencilState(solidDepth)
      encoder.setCullMode(.none)
      for body in bodyList {
        guard let vb = body.vertexBuffer, let ib = body.indexBuffer, body.indexCount > 0 else { continue }
        var draw = DrawUniforms()
        draw.baseColor = SIMD4<Float>(body.material.baseColor.x, body.material.baseColor.y,
                                      body.material.baseColor.z, 1)
        draw.metallic = body.material.metallic
        draw.roughness = body.material.roughness
        draw.faceIdBase = UInt32(truncatingIfNeeded: body.id) &* 65536
        draw.selectedFace = (sel?.bodyId == body.id) ? (sel?.faceIndex ?? 0) : 0
        encoder.setVertexBuffer(vb, offset: 0, index: 0)
        encoder.setVertexBytes(&frame, length: MemoryLayout<FrameUniforms>.stride, index: 1)
        encoder.setFragmentBytes(&frame, length: MemoryLayout<FrameUniforms>.stride, index: 0)
        encoder.setFragmentBytes(&draw, length: MemoryLayout<DrawUniforms>.stride, index: 1)
        encoder.drawIndexedPrimitives(type: .triangle,
                                      indexCount: body.indexCount,
                                      indexType: .uint32,
                                      indexBuffer: ib,
                                      indexBufferOffset: 0)
      }

      // Pass 3：边线
      encoder.setRenderPipelineState(linePipeline)
      encoder.setDepthStencilState(lineDepth)
      var line = LineUniforms()
      line.color = SIMD4<Float>(0.14, 0.15, 0.17, 0.92)
      line.widthPx = 1.2
      for body in bodyList {
        guard let eb = body.edgeBuffer, body.edgeCount > 0 else { continue }
        encoder.setVertexBuffer(eb, offset: 0, index: 0)
        encoder.setVertexBytes(&frame, length: MemoryLayout<FrameUniforms>.stride, index: 1)
        encoder.setVertexBytes(&line, length: MemoryLayout<LineUniforms>.stride, index: 2)
        encoder.setFragmentBytes(&line, length: MemoryLayout<LineUniforms>.stride, index: 2)
        encoder.drawPrimitives(type: .triangle,
                               vertexStart: 0,
                               vertexCount: 6,
                               instanceCount: body.edgeCount)
      }
      encoder.endEncoding()
    }

    // —— Pass 7：合成到 drawable ——
    if let passDescriptor = view.currentRenderPassDescriptor,
       let encoder = commandBuffer.makeRenderCommandEncoder(descriptor: passDescriptor) {
      encoder.label = "Composite"
      encoder.setRenderPipelineState(compositePipeline)
      encoder.setFragmentBytes(&frame, length: MemoryLayout<FrameUniforms>.stride, index: 0)
      encoder.setFragmentTexture(hdrColor, index: 0)
      encoder.setFragmentTexture(idColor, index: 1)
      encoder.drawPrimitives(type: .triangle, vertexStart: 0, vertexCount: 3)
      encoder.endEncoding()
    }

    commandBuffer.present(drawable)
    commandBuffer.commit()
  }

  // MARK: - 拾取

  func pick(at point: CGPoint, viewSize: CGSize) -> Selection? {
    guard let idColor, viewSize.width > 0, viewSize.height > 0 else { return nil }
    let px = Int(point.x / viewSize.width * CGFloat(idColor.width))
    let py = Int(point.y / viewSize.height * CGFloat(idColor.height))
    guard px >= 0, py >= 0, px < idColor.width, py < idColor.height else { return nil }
    guard let buffer = device.makeBuffer(length: 4, options: .storageModeShared),
          let commandBuffer = queue.makeCommandBuffer(),
          let blit = commandBuffer.makeBlitCommandEncoder() else { return nil }

    blit.copy(from: idColor,
              sourceSlice: 0,
              sourceLevel: 0,
              sourceOrigin: MTLOrigin(x: px, y: py, z: 0),
              sourceSize: MTLSize(width: 1, height: 1, depth: 1),
              to: buffer,
              destinationOffset: 0,
              destinationBytesPerRow: 4,
              destinationBytesPerImage: 4)
    blit.endEncoding()
    commandBuffer.commit()
    commandBuffer.waitUntilCompleted()

    let value = buffer.contents().load(as: UInt32.self)
    guard value != 0 else { return nil }
    return Selection(bodyId: BodyID(value / 65536), faceIndex: value % 65536)
  }

  // MARK: - 相机

  func applyCamera(_ state: CameraState) {
    stateLock.lock(); camera.state = state; stateLock.unlock()
  }
}

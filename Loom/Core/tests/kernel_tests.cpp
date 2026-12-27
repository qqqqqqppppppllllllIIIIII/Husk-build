// 宿主内核断言：几何正确性只在内核层验证（02 §12）
#include <cmath>
#include <cstdio>
#include <cstdlib>

#include "cad/session.h"

namespace {

constexpr double kPi = 3.14159265358979323846;
int g_failures = 0;

void check(bool condition, const char* what) {
  if (!condition) {
    std::printf("FAIL  %s\n", what);
    ++g_failures;
  } else {
    std::printf("ok    %s\n", what);
  }
}

void checkNear(double actual, double expected, double relTol, const char* what) {
  const double denom = std::fabs(expected) > 1e-12 ? std::fabs(expected) : 1.0;
  const double err = std::fabs(actual - expected) / denom;
  if (err > relTol) {
    std::printf("FAIL  %s (actual=%.6f expected=%.6f rel=%.3e)\n", what, actual, expected, err);
    ++g_failures;
  } else {
    std::printf("ok    %s (%.6f)\n", what, actual);
  }
}

cad::Axis3 originAxis() {
  cad::Axis3 a;
  a.origin = cad::Vec3{0, 0, 0};
  a.direction = cad::Dir3{0, 0, 1};
  a.xDirection = cad::Dir3{1, 0, 0};
  return a;
}

}  // namespace

int main() {
  cad::SessionConfig config;
  config.documentId = "unit-test";
  auto session = cad::ModelingSession::create(config);
  check(session != nullptr, "session created");

  // 1. 长方体 60 × 40 × 30 = 72 000 mm³
  cad::BoxDesc boxDesc;
  boxDesc.frame = originAxis();
  boxDesc.dx = 60.0;
  boxDesc.dy = 40.0;
  boxDesc.dz = 30.0;
  auto box = session->addBox(boxDesc);
  check(box.isOk(), "box created");
  checkNear(box.value().volume, 72000.0, 1e-9, "box volume = 72000");

  // 2. 圆柱 Ø10 × 40（穿过长方体）
  cad::CylinderDesc cylDesc;
  cad::Axis3 cylAxis = originAxis();
  cylAxis.origin = cad::Vec3{30.0, 20.0, -5.0};
  cylDesc.axis = cylAxis;
  cylDesc.radius = 5.0;
  cylDesc.height = 40.0;
  auto cylinder = session->addCylinder(cylDesc);
  check(cylinder.isOk(), "cylinder created");
  checkNear(cylinder.value().volume, kPi * 25.0 * 40.0, 1e-6, "cylinder volume");

  // 3. 差集：通孔
  auto cut = session->booleanOp(cad::BooleanKind::cut, box.value().id, cylinder.value().id);
  check(cut.isOk(), "boolean cut done");
  checkNear(cut.value().volume, 72000.0 - kPi * 25.0 * 30.0, 1e-4, "cut volume");
  check(session->bodyCount() == 1, "tool body consumed");

  // 4. 三角化
  cad::TessellationParams params;
  params.linearDeflection = 0.05;
  auto mesh = session->mesh(box.value().id, params);
  check(mesh.isOk(), "tessellation done");
  if (mesh.isOk()) {
    check(mesh.value().triangleCount() > 100, "triangle count > 100");
    check(mesh.value().normals.size() == mesh.value().positions.size(), "normals match positions");
    check(mesh.value().faceIndices.size() == mesh.value().vertexCount(), "face index per vertex");
    check(mesh.value().segmentCount() > 0, "edge segments present");
  }

  // 5. 撤销 / 重做
  check(session->undo().isOk(), "undo cut");
  check(session->bodyCount() == 2, "undo restores tool body");
  auto undoneProps = session->properties(box.value().id);
  check(undoneProps.isOk(), "undo box props readable");
  checkNear(undoneProps.value().volume, 72000.0, 1e-9, "undo restores geometry");
  check(session->redo().isOk(), "redo cut");
  check(session->bodyCount() == 1, "redo re-applies cut");
  check(session->undo().isOk() && session->undo().isOk(), "undo twice");
  check(session->bodyCount() == 1, "undo to single box");
  check(session->canRedo(), "redo available after undo");

  std::printf("\n%s (%d failures)\n", g_failures == 0 ? "PASSED" : "FAILED", g_failures);
  return g_failures == 0 ? 0 : 1;
}

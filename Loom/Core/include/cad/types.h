// cad/types.h — 基础类型、错误与 Result（对应设计文档 02 §4）
#pragma once

#include <array>
#include <cstdint>
#include <string>
#include <utility>
#include <vector>

namespace cad {

using BodyId    = std::uint64_t;  // 实体，单调递增
using FaceId    = std::uint64_t;  // 持久面 ID，0 = 无效
using EdgeId    = std::uint64_t;
using VertexId  = std::uint64_t;
using FeatureId = std::uint64_t;

struct Vec3 { double x = 0.0, y = 0.0, z = 0.0; };
struct Dir3 { double x = 0.0, y = 0.0, z = 1.0; };
struct Axis3 { Vec3 origin; Dir3 direction; Dir3 xDirection{1.0, 0.0, 0.0}; };

struct Bounds {
  Vec3 min;
  Vec3 max;
  bool valid = false;
};

enum class ErrorCode : std::uint8_t {
  ok = 0,
  invalidArgument,
  notFound,
  emptyResult,
  degenerate,
  booleanFailed,
  filletFailed,
  chamferFailed,
  shellFailed,
  draftFailed,
  sweepFailed,
  loftFailed,
  selfIntersection,
  invalidTopology,
  cancelled,
  ioError,
  unsupported,
  internal
};

struct Error {
  ErrorCode code = ErrorCode::ok;
  std::string message;               // 用户可读
  std::string detail;                // OCCT 状态串，仅日志
  std::vector<FaceId> relatedFaces;
  std::vector<EdgeId> relatedEdges;
};

inline Error makeError(ErrorCode code, std::string message, std::string detail = std::string()) {
  Error e;
  e.code = code;
  e.message = std::move(message);
  e.detail = std::move(detail);
  return e;
}

// 判别式 Result：C++ 层不抛异常（除 std::bad_alloc），错误经 Error 返回
template <class T>
class Result {
 public:
  static Result ok(T value) {
    Result r;
    r.ok_ = true;
    r.value_ = std::move(value);
    return r;
  }
  static Result fail(Error error) {
    Result r;
    r.ok_ = false;
    r.error_ = std::move(error);
    return r;
  }

  bool isOk() const noexcept { return ok_; }
  explicit operator bool() const noexcept { return ok_; }

  T& value() & { return value_; }
  const T& value() const& { return value_; }
  const Error& error() const& { return error_; }

 private:
  bool ok_ = false;
  T value_{};
  Error error_{};
};

template <>
class Result<void> {
 public:
  static Result ok() {
    Result r;
    r.ok_ = true;
    return r;
  }
  static Result fail(Error error) {
    Result r;
    r.ok_ = false;
    r.error_ = std::move(error);
    return r;
  }

  bool isOk() const noexcept { return ok_; }
  explicit operator bool() const noexcept { return ok_; }
  const Error& error() const& { return error_; }

 private:
  bool ok_ = false;
  Error error_{};
};

}  // namespace cad

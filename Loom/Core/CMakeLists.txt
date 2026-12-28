cmake_minimum_required(VERSION 3.20)
project(cadcore LANGUAGES CXX)

# 宿主机构建（Linux CI 用于快速编译/几何断言）；iOS 侧走 Xcode 工程
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_POSITION_INDEPENDENT_CODE ON)

find_package(OpenCASCADE REQUIRED)

add_library(cadcore STATIC
  src/occt_kernel.cpp
  src/document.cpp
  src/undo.cpp
  src/session.cpp
)

target_include_directories(cadcore PUBLIC
  ${CMAKE_CURRENT_SOURCE_DIR}/include
  ${OpenCASCADE_INCLUDE_DIR}
)

# 只链建模所需 toolkit：Ubuntu 的 OpenCASCADE_LIBRARIES 会带上 Draw/Visualization
# （libTKDraw / libfontconfig 等未安装的库），因此显式列清单。
set(CAD_OCCT_TOOLKITS
  TKernel TKMath
  TKG2d TKG3d TKGeomBase TKBRep
  TKGeomAlgo TKTopAlgo TKPrim
  TKBO TKBool TKFillet TKOffset TKShHealing
  TKMesh
)
target_link_libraries(cadcore PUBLIC ${CAD_OCCT_TOOLKITS})

if(MSVC)
  target_compile_options(cadcore PRIVATE /W3)
else()
  target_compile_options(cadcore PRIVATE -Wall -Wextra -Wno-unused-parameter)
endif()

option(CAD_BUILD_TESTS "Build host kernel tests" ON)
if(CAD_BUILD_TESTS)
  enable_testing()
  add_executable(kernel_tests tests/kernel_tests.cpp)
  target_link_libraries(kernel_tests PRIVATE cadcore)
  add_test(NAME kernel_tests COMMAND kernel_tests)
endif()

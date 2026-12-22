const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "cmake",
  version,
  source: {
    url: `https://github.com/Kitware/CMake/releases/download/v${version}/cmake-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: mac ? `
    CC=cc CXX=c++ ./bootstrap --prefix=/usr/local --parallel="$THORN_CORES" -- -DCMAKE_BUILD_TYPE=Release -DCMAKE_USE_OPENSSL=OFF -DBUILD_TESTING=OFF
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/cmake"
    if [ -f Copyright.txt ]; then cp Copyright.txt "$out/share/licenses/cmake/"; elif [ -f LICENSE.rst ]; then cp LICENSE.rst "$out/share/licenses/cmake/"; fi
  ` : `
    ./bootstrap --prefix=/usr --parallel="$THORN_CORES" -- -DCMAKE_BUILD_TYPE=Release -DCMAKE_USE_OPENSSL=OFF -DBUILD_TESTING=OFF
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/cmake"
    if [ -f Copyright.txt ]; then cp Copyright.txt "$out/share/licenses/cmake/"; elif [ -f LICENSE.rst ]; then cp LICENSE.rst "$out/share/licenses/cmake/"; fi
  `,
})

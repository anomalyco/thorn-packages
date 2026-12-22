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
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make, thorn.import("patchelf")],
  script: mac ? `
    CC=cc CXX=c++ ./bootstrap --prefix="$out" --parallel="$THORN_CORES" -- -DCMAKE_BUILD_TYPE=Release -DCMAKE_USE_OPENSSL=OFF -DBUILD_TESTING=OFF
    make
    make install
    mkdir -p "$out/share/licenses/cmake"
    if [ -f Copyright.txt ]; then cp Copyright.txt "$out/share/licenses/cmake/"; elif [ -f LICENSE.rst ]; then cp LICENSE.rst "$out/share/licenses/cmake/"; fi
  ` : `
    ./bootstrap --prefix=/usr --parallel="$THORN_CORES" -- -DCMAKE_BUILD_TYPE=Release -DCMAKE_USE_OPENSSL=OFF -DBUILD_TESTING=OFF
    make
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib" "$out/share/licenses/cmake"
    cp -L /usr/lib/x86_64-linux-gnu/libstdc++.so.6 /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    for f in "$out/bin/"*; do
      if [ -f "$f" ] && [ ! -L "$f" ]; then patchelf --set-rpath '$ORIGIN/../lib' "$f"; fi
    done
    if [ -f Copyright.txt ]; then cp Copyright.txt "$out/share/licenses/cmake/"; elif [ -f LICENSE.rst ]; then cp LICENSE.rst "$out/share/licenses/cmake/"; fi
  `,
})

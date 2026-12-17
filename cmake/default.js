const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const gxx = thorn.import("gxx-bootstrap@12.2.0-14+deb12u1")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const patchelf = thorn.import("patchelf")

const version = thorn.version

export default thorn.build({
  name: "cmake",
  version,
  source: {
    url: `https://github.com/Kitware/CMake/releases/download/v${version}/cmake-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, gxx, coreutils, make, patchelf],
  script: `
    ./bootstrap --prefix=/usr --parallel=4 -- -DCMAKE_BUILD_TYPE=Release -DCMAKE_USE_OPENSSL=OFF -DBUILD_TESTING=OFF
    make -j8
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

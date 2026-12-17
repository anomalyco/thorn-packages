const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`isl is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const make = thorn.import("make")
const gmp = thorn.import("gmp")

const version = thorn.version

export default thorn.build({
  name: "isl",
  version,
  source: {
    url: `https://libisl.sourceforge.io/isl-${version}.tar.xz`,
  },
  requires: [gmp],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  sysroot: !mac,
  env: { gmp: gmp.path() },
  script: mac ? `
    export CPATH="$gmp/include"
    export LDFLAGS="-L$gmp/lib"
    ./configure --prefix="$out" --with-gmp-prefix="$gmp"
    make -j6
    make install
    mkdir -p "$out/share/licenses/isl"
    for license in COPYING LICENSE; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/isl/"; fi
    done
  ` : `
    deps="$PWD/deps"
    mkdir -p "$deps/include" "$deps/lib"
    cp -a "$gmp/include/." "$deps/include/"
    cp -a "$gmp/lib/x86_64-linux-gnu/"*.so* "$deps/lib/"
    chmod -R u+w "$deps"
    export CPATH="$deps/include"
    export LDFLAGS="-L$deps/lib -Wl,-rpath,$deps/lib"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --with-gmp-prefix="$deps"
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/isl"
    for license in COPYING LICENSE; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/isl/"; fi
    done
  `,
})

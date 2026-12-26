const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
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
  tools: mac ? [coreutils, make] : [thorn.import("gcc-bootstrap@20261215T082954Z"), coreutils, make],
  sysroot: !mac,
  env: { gmp: gmp.path() },
  script: mac ? `
    export CPATH="$gmp/include"
    export LDFLAGS="-L$gmp/lib"
    ./configure --prefix=/usr/local --disable-shared --enable-static --with-gmp-prefix="$gmp"
    make
    stage_install /usr/local make DESTDIR="$out" install
    if [ -d "$out/lib/pkgconfig" ]; then sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc; fi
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
    make
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/isl"
    for license in COPYING LICENSE; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/isl/"; fi
    done
  `,
})

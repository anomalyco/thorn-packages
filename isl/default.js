const gcc = thorn.import("gcc-bootstrap@20261215T082954Z")
const coreutils = thorn.import("coreutils-bin")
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
  tools: [gcc, coreutils, make],
  sysroot: true,
  env: { gmp: gmp.path() },
  script: `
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

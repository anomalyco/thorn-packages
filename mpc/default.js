const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const gmp = thorn.import("gmp")
const mpfr = thorn.import("mpfr")

const version = thorn.version
const extension = version.localeCompare("1.4", "en", { numeric: true }) >= 0 ? "tar.xz" : "tar.gz"

export default thorn.build({
  name: "mpc",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/mpc/mpc-${version}.${extension}`,
  },
  requires: [gmp, mpfr],
  tools: mac ? [coreutils, make] : [thorn.import("gcc-bootstrap@20261215T082954Z"), coreutils, make],
  sysroot: !mac,
  env: { gmp: gmp.path(), mpfr: mpfr.path() },
  script: mac ? `
    export CPATH="$gmp/include:$mpfr/include"
    export LDFLAGS="-L$gmp/lib -L$mpfr/lib"
    ./configure --prefix=/usr/local --disable-shared --enable-static --with-gmp="$gmp" --with-mpfr="$mpfr"
    make
    stage_install /usr/local make DESTDIR="$out" install
    if [ -d "$out/lib/pkgconfig" ]; then sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc; fi
    mkdir -p "$out/share/licenses/mpc"
    cp COPYING.LESSER "$out/share/licenses/mpc/"
  ` : `
    deps="$PWD/deps"
    mkdir -p "$deps/include" "$deps/lib"
    for dep in "$gmp" "$mpfr"; do
      cp -a "$dep/include/." "$deps/include/"
      cp -a "$dep/lib/x86_64-linux-gnu/"*.so* "$deps/lib/"
      chmod -R u+w "$deps"
    done
    export CPATH="$deps/include"
    export LDFLAGS="-L$deps/lib -Wl,-rpath,$deps/lib"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --with-gmp="$deps" --with-mpfr="$deps"
    make
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/mpc"
    cp COPYING.LESSER "$out/share/licenses/mpc/"
  `,
})

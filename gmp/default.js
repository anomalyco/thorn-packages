const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "gmp",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/gmp/gmp-${version}.tar.xz`,
  },
  tools: mac ? [coreutils, make] : [thorn.import("gcc-bootstrap@20261215T082954Z"), coreutils, make, thorn.import("m4")],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix=/usr/local --disable-shared --enable-static --disable-assembly
    make
    stage_install /usr/local make DESTDIR="$out" install
    if [ -d "$out/lib/pkgconfig" ]; then sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc; fi
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --disable-assembly
    make
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  `,
})

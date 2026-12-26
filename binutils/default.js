// GNU binutils does not support native aarch64-apple-darwin (Mach-O arm64).
// On macOS Thorn's runtime provides Apple's toolchain; binutils here is Linux-only for gcc.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version

export default thorn.build({
  name: "binutils",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/binutils/binutils-${version}.tar.xz`,
  },
  requires: [thorn.import("libc")],
  tools: [thorn.import("gcc-bootstrap@20261215T082954Z"), make, coreutils],
  script: `
    ./configure --prefix="$out" --disable-nls --disable-werror --disable-gprofng --disable-gold --disable-shared --enable-static --with-debuginfod=no
    make
    make install
    mkdir -p "$out/share/licenses/binutils"
    cp COPYING COPYING.LIB COPYING3 COPYING3.LIB "$out/share/licenses/binutils/"
  `,
})

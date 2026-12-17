const gcc = thorn.import("gcc-bootstrap@20261215T082954Z")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const libc = thorn.import("libc")

const version = thorn.version

export default thorn.build({
  name: "binutils",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/binutils/binutils-${version}.tar.xz`,
  },
  requires: [libc],
  tools: [gcc, make, coreutils],
  script: `
    ./configure --prefix="$out" --disable-nls --disable-werror --disable-gprofng --disable-gold --disable-shared --enable-static --with-debuginfod=no
    make -j8
    make install
    mkdir -p "$out/share/licenses/binutils"
    cp COPYING COPYING.LIB COPYING3 COPYING3.LIB "$out/share/licenses/binutils/"
  `,
})

const gcc = thorn.import("gcc-bootstrap@20261215T082954Z")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const m4 = thorn.import("m4")

const version = thorn.version

export default thorn.build({
  name: "gmp",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/gmp/gmp-${version}.tar.xz`,
  },
  tools: [gcc, coreutils, make, m4],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --disable-assembly
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  `,
})

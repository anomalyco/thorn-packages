const version = thorn.version
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "gmp",
  tools: [gcc, coreutils, make, m4],
  sysroot: true,
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/gmp/gmp-${version}.tar.xz`,
  },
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

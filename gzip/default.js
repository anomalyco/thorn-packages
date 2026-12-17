const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "gzip",
  requires: [libc],
  tools: [gcc, coreutils, make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/gzip/gzip-${version}.tar.gz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out"
    make -j6
    make install
    mkdir -p "$out/share/licenses/gzip"
    cp COPYING "$out/share/licenses/gzip/"
  `,
})

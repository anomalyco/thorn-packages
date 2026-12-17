const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "gawk",
  requires: [libc],
  tools: [gcc, coreutils, make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/gawk/gawk-${version}.tar.xz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/gawk"
    cp COPYING "$out/share/licenses/gawk/"
  `,
})

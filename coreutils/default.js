const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const make = thorn.import("make")

export default thorn.build({
  name: "coreutils",
  requires: [libc],
  tools: [gcc, make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/coreutils/coreutils-${version}.tar.xz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/coreutils"
    cp COPYING "$out/share/licenses/coreutils/"
  `,
})

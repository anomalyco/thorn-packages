const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "m4",
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/m4/m4-${version}.tar.xz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/m4"
    cp COPYING "$out/share/licenses/m4/"
  `,
})

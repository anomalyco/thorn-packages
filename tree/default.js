const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "tree",
  version: "2.1.0",
  source: {
    url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/t/tree/tree_2.1.0.orig.tar.gz",
    sha256: "0160c535bff2b0dc6a830b9944e981e3427380f63e748da96ced7071faebabf6",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    make -j4
    mkdir -p "$out/bin"
    install -m755 tree "$out/bin/tree"
    mkdir -p "$out/share/licenses/tree"
    cp LICENSE "$out/share/licenses/tree/"
  `,
})

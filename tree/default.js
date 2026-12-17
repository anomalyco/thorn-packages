const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "tree",
  version,
  source: {
    url: `https://github.com/Old-Man-Programmer/tree/archive/refs/tags/${version}.tar.gz`,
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

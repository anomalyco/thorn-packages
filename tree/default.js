const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "tree",
  version,
  source: {
    url: `https://github.com/Old-Man-Programmer/tree/archive/refs/tags/${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: `
    make -j4
    mkdir -p "$out/bin"
    install -m755 tree "$out/bin/tree"
    mkdir -p "$out/share/licenses/tree"
    cp LICENSE "$out/share/licenses/tree/"
  `,
})

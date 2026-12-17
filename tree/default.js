const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`tree is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "tree",
  version,
  source: {
    url: `https://github.com/Old-Man-Programmer/tree/archive/refs/tags/${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  script: `
    make -j4
    mkdir -p "$out/bin"
    install -m755 tree "$out/bin/tree"
    mkdir -p "$out/share/licenses/tree"
    cp LICENSE "$out/share/licenses/tree/"
  `,
})

const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`hello is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "hello",
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, coreutils, make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/hello/hello-${version}.tar.gz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/hello"
    cp COPYING "$out/share/licenses/hello/"
  `,
})

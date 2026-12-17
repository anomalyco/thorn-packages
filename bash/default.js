const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`bash is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "bash",
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [coreutils, make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/bash/bash-${version}.tar.gz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/bash"
    cp COPYING "$out/share/licenses/bash/"
  `,
})

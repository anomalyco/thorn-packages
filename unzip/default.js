const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`unzip is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const libc = thorn.import("libc", { platform: "linux-amd64" })

const version = thorn.version
const compact = version.split(".").join("")

export default thorn.build({
  name: "unzip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/unzip${compact}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils],
  script: mac ? `
    make -f unix/Makefile generic CC=cc
    install -Dm755 unzip "$out/bin/unzip"
    install -Dm755 funzip "$out/bin/funzip"
    install -Dm755 unzipsfx "$out/bin/unzipsfx"
    ln -s unzip "$out/bin/zipinfo"
    mkdir -p "$out/share/licenses/unzip"
    cp LICENSE "$out/share/licenses/unzip/"
  ` : `
    make -f unix/Makefile generic CC=gcc
    install -Dm755 unzip "$out/bin/unzip"
    install -Dm755 funzip "$out/bin/funzip"
    install -Dm755 unzipsfx "$out/bin/unzipsfx"
    ln -s unzip "$out/bin/zipinfo"
    mkdir -p "$out/share/licenses/unzip"
    cp LICENSE "$out/share/licenses/unzip/"
  `,
})

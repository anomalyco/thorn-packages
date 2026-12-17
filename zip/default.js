const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zip is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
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
  name: "zip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/zip${compact}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils],
  script: mac ? `
    make -f unix/Makefile generic CC=cc CPP="cc -E"
    for command in zip zipcloak zipnote zipsplit; do
      install -Dm755 "$command" "$out/bin/$command"
    done
    mkdir -p "$out/share/licenses/zip"
    cp LICENSE "$out/share/licenses/zip/"
  ` : `
    make -f unix/Makefile generic CC=gcc CPP="gcc -E"
    for command in zip zipcloak zipnote zipsplit; do
      install -Dm755 "$command" "$out/bin/$command"
    done
    mkdir -p "$out/share/licenses/zip"
    cp LICENSE "$out/share/licenses/zip/"
  `,
})

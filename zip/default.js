const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version
const compact = version.split(".").join("")

export default thorn.build({
  name: "zip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/zip${compact}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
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

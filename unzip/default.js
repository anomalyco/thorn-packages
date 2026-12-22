const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version
const compact = version.split(".").join("")

export default thorn.build({
  name: "unzip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/unzip${compact}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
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

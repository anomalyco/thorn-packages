const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const libc = thorn.import("libc")

const version = thorn.version
const compact = version.split(".").join("")

export default thorn.build({
  name: "unzip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/unzip${compact}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, make, coreutils],
  script: `
    make -f unix/Makefile generic CC=gcc
    install -Dm755 unzip "$out/bin/unzip"
    install -Dm755 funzip "$out/bin/funzip"
    install -Dm755 unzipsfx "$out/bin/unzipsfx"
    ln -s unzip "$out/bin/zipinfo"
    mkdir -p "$out/share/licenses/unzip"
    cp LICENSE "$out/share/licenses/unzip/"
  `,
})

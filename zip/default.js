const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const libc = thorn.import("libc")

const version = thorn.version
const compact = version.split(".").join("")

export default thorn.build({
  name: "zip",
  version,
  source: {
    url: `https://downloads.sourceforge.net/infozip/zip${compact}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, make, coreutils],
  script: `
    make -f unix/Makefile generic CC=gcc CPP="gcc -E"
    for command in zip zipcloak zipnote zipsplit; do
      install -Dm755 "$command" "$out/bin/$command"
    done
    mkdir -p "$out/share/licenses/zip"
    cp LICENSE "$out/share/licenses/zip/"
  `,
})

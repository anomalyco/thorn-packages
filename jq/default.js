if (thorn.platform !== "linux-amd64") throw new Error(`jq builds from source only on linux-amd64; use jq-bin on ${thorn.platform}`)
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "jq",
  version: "1.8.2",
  source: {
    url: "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-1.8.2.tar.gz",
    sha256: "71b8d6e8f5fe81f6c6d0d110e3892251f6ce76ed095abd315e26e6e1193af3af",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    ./configure --prefix="$out" --with-oniguruma=builtin --disable-shared --disable-docs --disable-maintainer-mode
    make -j6
    mkdir -p "$out/bin"
    install -m755 jq "$out/bin/jq"
    "$out/bin/jq" -en '"thorn" | test("^thorn$")'
    mkdir -p "$out/share/licenses/jq"
    cp COPYING "$out/share/licenses/jq/"
  `,
})

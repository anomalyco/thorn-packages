const version = thorn.version
if (thorn.platform !== "linux-amd64") throw new Error(`jq builds from source only on linux-amd64; use jq-bin on ${thorn.platform}`)
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "jq",
  version,
  source: {
    url: `https://github.com/jqlang/jq/releases/download/jq-${version}/jq-${version}.tar.gz`,
    checksums: `https://github.com/jqlang/jq/releases/download/jq-${version}/sha256sum.txt`,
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

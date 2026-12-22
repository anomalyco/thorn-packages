const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "jq",
  version,
  source: {
    url: `https://github.com/jqlang/jq/releases/download/jq-${version}/jq-${version}.tar.gz`,
    checksums: `https://github.com/jqlang/jq/releases/download/jq-${version}/sha256sum.txt`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: `
    ./configure --prefix=/usr/local --with-oniguruma=builtin --disable-shared --disable-docs --disable-maintainer-mode
    make
    stage_install /usr/local make DESTDIR="$out" install
    "$out/bin/jq" -en '"thorn" | test("^thorn$")'
    mkdir -p "$out/share/licenses/jq"
    cp COPYING "$out/share/licenses/jq/"
  `,
})

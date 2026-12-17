const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`jq is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

export default thorn.build({
  name: "jq",
  version,
  source: {
    url: `https://github.com/jqlang/jq/releases/download/jq-${version}/jq-${version}.tar.gz`,
    checksums: `https://github.com/jqlang/jq/releases/download/jq-${version}/sha256sum.txt`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, coreutils, make],
  script: `
    ./configure --prefix="$out" --with-oniguruma=builtin --disable-shared --disable-docs --disable-maintainer-mode
    make -j6
    mkdir -p "$out/bin"
    cp jq "$out/bin/jq"
    chmod 755 "$out/bin/jq"
    "$out/bin/jq" -en '"thorn" | test("^thorn$")'
    mkdir -p "$out/share/licenses/jq"
    cp COPYING "$out/share/licenses/jq/"
  `,
})

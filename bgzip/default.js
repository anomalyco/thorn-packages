const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const blood = thorn.import("blood-bin@0.0.26")

export default thorn.build({
  name: "bgzip",
  version,
  source: {
    url: `https://github.com/ChargingTrex/bgzip/archive/refs/tags/v${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [blood] : [blood, thorn.import("clang-bootstrap"), thorn.import("coreutils")],
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/bgzip"
    work=$(mktemp -d)
    (cd apps/bgzip && blood --db "$work/db" build -o "$out/bin/bgzip")
    chmod 755 "$out/bin/bgzip"
    "$out/bin/bgzip" --version
    cp LICENSE "$out/share/licenses/bgzip/"
  `,
})

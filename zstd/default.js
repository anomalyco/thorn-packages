const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zstd is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "zstd",
  version,
  source: {
    url: `https://github.com/facebook/zstd/releases/download/v${version}/zstd-${version}.tar.gz`,
  },
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    make -C lib -j6
    make -C lib install PREFIX="$out"
    mkdir -p "$out/share/licenses/zstd"
    cp LICENSE COPYING "$out/share/licenses/zstd/"
  ` : `
    make -C lib -j6
    make -C lib install PREFIX=/usr LIBDIR=/usr/lib/x86_64-linux-gnu DESTDIR="$out"
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/zstd"
    cp LICENSE COPYING "$out/share/licenses/zstd/"
  `,
})

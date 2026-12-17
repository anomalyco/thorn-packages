const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zlib is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "zlib",
  version,
  source: {
    url: `https://github.com/madler/zlib/releases/download/v${version}/zlib-${version}.tar.gz`,
  },
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out"
    make -j6
    make test
    make install
    mkdir -p "$out/share/licenses/zlib"
    cp LICENSE "$out/share/licenses/zlib/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu
    make -j6
    make test
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/zlib"
    cp LICENSE "$out/share/licenses/zlib/"
  `,
})

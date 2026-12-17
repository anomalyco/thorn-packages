const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`rsync is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "rsync",
  version,
  source: {
    url: `https://download.samba.org/pub/rsync/src/rsync-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  script: `
    ./configure --prefix="$out" --with-included-popt --with-included-zlib --disable-rsync-ssl --disable-openssl --disable-xxhash --disable-zstd --disable-lz4
    make -j8
    make install
    mkdir -p "$out/share/licenses/rsync"
    cp COPYING "$out/share/licenses/rsync/"
  `,
})

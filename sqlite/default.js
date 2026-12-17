const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`sqlite is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "sqlite",
  version,
  source: {
    url: `https://github.com/sqlite/sqlite/archive/refs/tags/version-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-readline --disable-load-extension --soname=legacy
    make -j6
    make install
    mkdir -p "$out/share/licenses/sqlite"
    cp LICENSE.md "$out/share/licenses/sqlite/" 2>/dev/null || true
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-readline --disable-load-extension --soname=legacy
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/sqlite"
    cp LICENSE.md "$out/share/licenses/sqlite/" 2>/dev/null || true
  `,
})

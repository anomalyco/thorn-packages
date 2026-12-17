const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`flex is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "flex",
  version,
  source: {
    url: `https://github.com/westes/flex/releases/download/v${version}/flex-${version}.tar.gz`,
  },
  requires: mac ? [m4] : [libc, m4],
  tools: mac ? [coreutils, make, m4] : [gcc, coreutils, make, m4],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/flex"
    cp COPYING "$out/share/licenses/flex/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/flex"
    cp COPYING "$out/share/licenses/flex/"
  `,
})

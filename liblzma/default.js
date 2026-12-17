const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`liblzma is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "liblzma",
  version,
  source: {
    url: `https://github.com/tukaani-project/xz/releases/download/v${version}/xz-${version}.tar.xz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls --disable-doc --disable-scripts
    make -j6
    make install
    mkdir -p "$out/share/licenses/liblzma"
    cp COPYING "$out/share/licenses/liblzma/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls --disable-doc --disable-scripts
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/liblzma"
    cp COPYING "$out/share/licenses/liblzma/"
  `,
})

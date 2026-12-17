const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ffi is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

export default thorn.build({
  name: "ffi",
  version,
  source: {
    url: `https://github.com/libffi/libffi/releases/download/v${version}/libffi-${version}.tar.gz`,
  },
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-multi-os-directory --disable-docs
    make -j6
    make install
    mkdir -p "$out/share/licenses/ffi"
    cp LICENSE "$out/share/licenses/ffi/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-multi-os-directory --disable-docs
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/ffi"
    cp LICENSE "$out/share/licenses/ffi/"
  `,
})

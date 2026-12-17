const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`expat is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

export default thorn.build({
  name: "expat",
  version,
  source: {
    url: `https://github.com/libexpat/libexpat/releases/download/R_${version.split(".").join("_")}/expat-${version}.tar.xz`,
  },
  tools: mac ? [make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --without-docbook --without-tests --without-examples --without-xmlwf
    make -j6
    make install
    mkdir -p "$out/share/licenses/expat"
    cp COPYING "$out/share/licenses/expat/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --without-docbook --without-tests --without-examples --without-xmlwf
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/expat"
    cp COPYING "$out/share/licenses/expat/"
  `,
})

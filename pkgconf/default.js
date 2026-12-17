const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`pkgconf is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const make = thorn.import("make")

export default thorn.build({
  name: "pkgconf",
  version,
  source: {
    url: `https://distfiles.ariadne.space/pkgconf/pkgconf-${version}.tar.xz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make] : [gcc, coreutils, make],
  script: mac ? `
    ./configure --prefix="$out" --disable-shared
    make -j6
    make install
    ln -s pkgconf "$out/bin/pkg-config"
    mkdir -p "$out/share/licenses/pkgconf"
    cp COPYING "$out/share/licenses/pkgconf/"
  ` : `
    ./configure --prefix="$out" --disable-shared --with-pkg-config-dir=/usr/lib/x86_64-linux-gnu/pkgconfig:/usr/lib/pkgconfig:/usr/share/pkgconfig
    make -j6
    make install
    ln -s pkgconf "$out/bin/pkg-config"
    mkdir -p "$out/share/licenses/pkgconf"
    cp COPYING "$out/share/licenses/pkgconf/"
  `,
})

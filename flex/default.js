const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "flex",
  version,
  source: {
    url: `https://github.com/westes/flex/releases/download/v${version}/flex-${version}.tar.gz`,
  },
  requires: mac ? [m4] : [thorn.import("libc"), m4],
  tools: mac ? [coreutils, make, m4] : [thorn.import("gcc"), coreutils, make, m4],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix=/usr/local --disable-nls
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/flex"
    cp COPYING "$out/share/licenses/flex/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/flex"
    cp COPYING "$out/share/licenses/flex/"
  `,
})

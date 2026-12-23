const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "sqlite",
  version,
  source: {
    url: `https://github.com/sqlite/sqlite/archive/refs/tags/version-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix=/usr/local --disable-shared --enable-static --disable-readline --disable-load-extension --soname=legacy
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/sqlite"
    cp LICENSE.md "$out/share/licenses/sqlite/" 2>/dev/null || true
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-readline --disable-load-extension --soname=legacy
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/sqlite"
    cp LICENSE.md "$out/share/licenses/sqlite/" 2>/dev/null || true
  `,
})

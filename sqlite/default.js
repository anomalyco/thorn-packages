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

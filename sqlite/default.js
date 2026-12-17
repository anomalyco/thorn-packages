const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "sqlite",
  version,
  source: {
    url: `https://github.com/sqlite/sqlite/archive/refs/tags/version-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-readline --disable-load-extension --soname=legacy
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/sqlite"
    cp LICENSE.md "$out/share/licenses/sqlite/" 2>/dev/null || true
  `,
})

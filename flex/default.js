const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const m4 = thorn.import("m4")

const version = thorn.version

export default thorn.build({
  name: "flex",
  version,
  source: {
    url: `https://github.com/westes/flex/releases/download/v${version}/flex-${version}.tar.gz`,
  },
  requires: [libc, m4],
  tools: [gcc, coreutils, make, m4],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/flex"
    cp COPYING "$out/share/licenses/flex/"
  `,
})

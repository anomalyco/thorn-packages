const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "libevent",
  version,
  source: {
    url: `https://github.com/libevent/libevent/releases/download/release-${version}-stable/libevent-${version}-stable.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-openssl --disable-samples --disable-debug-mode
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/libevent"
    cp LICENSE "$out/share/licenses/libevent/"
  `,
})

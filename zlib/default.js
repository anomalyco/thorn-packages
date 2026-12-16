const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "zlib",
  version: "1.4",
  source: {
    url: "https://github.com/madler/zlib/releases/download/v1.4/zlib-1.4.tar.gz",
    sha256: "02dd159783677a749c04adbdd02b55b8a2bcc7e054f51b76b549199a916ad584",
  },
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu
    make -j6
    make test
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/zlib"
    cp LICENSE "$out/share/licenses/zlib/"
  `,
})

const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "zstd",
  version: "1.5.4",
  source: {
    url: "https://github.com/facebook/zstd/releases/download/v1.5.4/zstd-1.5.4.tar.gz",
    sha256: "0f470992aedad543126d06efab344dc5f3e171893810455787d38347343a4424",
  },
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    make -C lib -j6
    make -C lib install PREFIX=/usr LIBDIR=/usr/lib/x86_64-linux-gnu DESTDIR="$out"
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/zstd"
    cp LICENSE COPYING "$out/share/licenses/zstd/"
  `,
})

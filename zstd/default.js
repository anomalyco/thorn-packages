const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "zstd",
  version,
  source: {
    url: `https://github.com/facebook/zstd/releases/download/v${version}/zstd-${version}.tar.gz`,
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

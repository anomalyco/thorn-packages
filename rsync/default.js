const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "rsync",
  version,
  source: {
    url: `https://download.samba.org/pub/rsync/src/rsync-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    ./configure --prefix="$out" --with-included-popt --with-included-zlib --disable-rsync-ssl --disable-openssl --disable-xxhash --disable-zstd --disable-lz4
    make -j8
    make install
    mkdir -p "$out/share/licenses/rsync"
    cp COPYING "$out/share/licenses/rsync/"
  `,
})

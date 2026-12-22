const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install' : "make install"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "rsync",
  version,
  source: {
    url: `https://download.samba.org/pub/rsync/src/rsync-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: `
    ./configure --prefix=${prefix} --with-included-popt --with-included-zlib --disable-rsync-ssl --disable-openssl --disable-xxhash --disable-zstd --disable-lz4
    make
    ${install}
    mkdir -p "$out/share/licenses/rsync"
    cp COPYING "$out/share/licenses/rsync/"
  `,
})

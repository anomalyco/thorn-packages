const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "libevent",
  version,
  source: {
    url: `https://github.com/libevent/libevent/releases/download/release-${version}-stable/libevent-${version}-stable.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-openssl --disable-samples --disable-debug-mode
    make -j8
    make install
    mkdir -p "$out/share/licenses/libevent"
    cp LICENSE "$out/share/licenses/libevent/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-openssl --disable-samples --disable-debug-mode
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/libevent"
    cp LICENSE "$out/share/licenses/libevent/"
  `,
})

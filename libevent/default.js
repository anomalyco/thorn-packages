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
    ./configure --prefix=/usr/local --disable-shared --enable-static --disable-openssl --disable-samples --disable-debug-mode
    make
    stage_install /usr/local make DESTDIR="$out" install
    if [ -d "$out/lib/pkgconfig" ]; then sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc; fi
    mkdir -p "$out/share/licenses/libevent"
    cp LICENSE "$out/share/licenses/libevent/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-openssl --disable-samples --disable-debug-mode
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/libevent"
    cp LICENSE "$out/share/licenses/libevent/"
  `,
})

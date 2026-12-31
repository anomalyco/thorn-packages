const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "liblzma",
  version,
  source: {
    url: `https://github.com/tukaani-project/xz/releases/download/v${version}/xz-${version}.tar.xz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr/local --disable-nls --disable-doc --disable-scripts --disable-xz --disable-xzdec --disable-lzmadec --disable-lzmainfo
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/liblzma"
    cp COPYING "$out/share/licenses/liblzma/"
  ` : `
    export LDFLAGS="-Wl,-rpath,'\\$\\$ORIGIN/../lib/x86_64-linux-gnu'"
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls --disable-doc --disable-scripts --disable-xz --disable-xzdec --disable-lzmadec --disable-lzmainfo
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/liblzma"
    cp COPYING "$out/share/licenses/liblzma/"
  `,
})

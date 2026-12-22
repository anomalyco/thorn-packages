const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "bison",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/bison/bison-${version}.tar.xz`,
  },
  requires: mac ? [m4] : [thorn.import("libc"), m4],
  tools: mac ? [coreutils, make, m4] : [thorn.import("gcc"), coreutils, make, m4],
  sysroot: !mac,
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr/local --disable-nls
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/bison"
    cp COPYING "$out/share/licenses/bison/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/bison"
    cp COPYING "$out/share/licenses/bison/"
  `,
})

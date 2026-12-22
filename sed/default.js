const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install' : "make install"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "sed",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/sed/sed-${version}.tar.xz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=${prefix} --disable-nls
    make
    ${install}
    mkdir -p "$out/share/licenses/sed"
    cp COPYING "$out/share/licenses/sed/"
  `,
})

const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install' : "make install"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "xz",
  version,
  source: {
    url: `https://github.com/tukaani-project/xz/releases/download/v${version}/xz-${version}.tar.xz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=${prefix} --disable-nls --disable-shared
    make
    ${install}
    mkdir -p "$out/share/licenses/xz"
    cp COPYING "$out/share/licenses/xz/"
  `,
})

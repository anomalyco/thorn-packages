const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install' : "make install"
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "m4",
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc-bootstrap@20261215T082954Z"), thorn.import("coreutils"), make],
  sysroot: !mac,
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/m4/m4-${version}.tar.xz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=${prefix} --disable-nls
    make
    ${install}
    mkdir -p "$out/share/licenses/m4"
    cp COPYING "$out/share/licenses/m4/"
  `,
})

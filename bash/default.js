const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install' : "make install"
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
export default thorn.build({
  name: "bash",
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc"), thorn.import("coreutils"), make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/bash/bash-${version}.tar.gz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=${prefix} --disable-nls
    make
    ${install}
    mkdir -p "$out/share/licenses/bash"
    cp COPYING "$out/share/licenses/bash/"
  `,
})

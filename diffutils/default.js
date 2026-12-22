const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const make = thorn.import("make")

// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
export default thorn.build({
  name: "diffutils",
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc"), thorn.import("coreutils"), make],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/diffutils/diffutils-${version}.tar.xz`,
  },
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/diffutils"
    cp COPYING "$out/share/licenses/diffutils/"
  `,
})

const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version

export default thorn.build({
  name: "patchelf",
  version,
  source: {
    url: `https://github.com/NixOS/patchelf/releases/download/${version}/patchelf-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
  script: mac ? `
    CC=cc CXX=c++ ./configure --prefix=/usr/local
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/patchelf"
    cp COPYING "$out/share/licenses/patchelf/"
  ` : `
    ./configure --prefix="$out"
    make
    make install
    mkdir -p "$out/share/licenses/patchelf"
    cp COPYING "$out/share/licenses/patchelf/"
  `,
})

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
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
  script: mac ? `
    CC=cc CXX=c++ ./configure --prefix="$out"
    make -j6
    make install
    mkdir -p "$out/share/licenses/patchelf"
    cp COPYING "$out/share/licenses/patchelf/"
  ` : `
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib"
    ./configure --prefix="$out"
    make -j6
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{stdc++,gcc_s}.so.* "$out/lib/"
    mkdir -p "$out/share/licenses/patchelf"
    cp COPYING "$out/share/licenses/patchelf/"
  `,
})

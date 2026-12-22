const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version
if (version.localeCompare("1.4.5", "en", { numeric: true }) > 0) {
  throw new Error(`btop ${version} requires C++23 libstdc++ from GCC 14+; this recipe builds with the registry gcc 12 line`)
}

export default thorn.build({
  name: "btop",
  version,
  source: {
    url: `https://codeload.github.com/aristocratos/btop/tar.gz/refs/tags/v${version}`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils, thorn.import("patchelf")],
  script: mac ? `
    make -j6 CXX=c++ CC=cc
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/btop"
    cp LICENSE "$out/share/licenses/btop/"
  ` : `
    make -j6
    make install PREFIX="$out"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{stdc++,gcc_s}.so.* "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/btop"
    mkdir -p "$out/share/licenses/btop"
    cp LICENSE "$out/share/licenses/btop/"
  `,
})

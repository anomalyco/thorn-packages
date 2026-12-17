const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`btop is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })
const libc = thorn.import("libc", { platform: "linux-amd64" })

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
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils, patchelf],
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

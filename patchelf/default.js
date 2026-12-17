const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`patchelf is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const libc = thorn.import("libc", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "patchelf",
  version,
  source: {
    url: `https://github.com/NixOS/patchelf/releases/download/${version}/patchelf-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils],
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

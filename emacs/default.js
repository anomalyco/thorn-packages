const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`emacs is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const readline = thorn.import("readline", { platform: "linux-amd64" })
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "emacs",
  tools: mac ? [make] : [gcc, make, coreutils, readline, patchelf],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/emacs/emacs-${version}.tar.xz`,
  },
  script: mac ? `
    ./configure --prefix="$out" --without-all --without-x --without-ns --without-native-compilation --without-compress-install --with-dumping=none
    make -j8
    make install
    mkdir -p "$out/share/licenses/emacs"
    cp COPYING "$out/share/licenses/emacs/"
  ` : `
    ./configure --prefix="$out" --without-all --without-x --without-native-compilation --without-compress-install --with-dumping=none
    make -j8
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/emacs-${version}"
    mkdir -p "$out/share/licenses/emacs"
    cp COPYING "$out/share/licenses/emacs/"
  `,
})

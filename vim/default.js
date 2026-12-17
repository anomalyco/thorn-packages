const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`vim is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const readline = thorn.import("readline", { platform: "linux-amd64" })
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "vim",
  version,
  source: {
    url: `https://codeload.github.com/vim/vim/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [coreutils, make] : [gcc, make, coreutils, readline, patchelf],
  script: mac ? `
    ./configure --prefix="$out" --with-tlib=ncurses --disable-gui --without-x --disable-nls
    make -j8
    make install
    mkdir -p "$out/share/licenses/vim"
    cp LICENSE "$out/share/licenses/vim/"
  ` : `
    ./configure --prefix="$out" --with-tlib=tinfo --disable-gui --without-x --disable-nls
    make -j8
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/vim"
    mkdir -p "$out/share/licenses/vim"
    cp LICENSE "$out/share/licenses/vim/"
  `,
})

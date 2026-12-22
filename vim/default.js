const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

export default thorn.build({
  name: "vim",
  version,
  source: {
    url: `https://codeload.github.com/vim/vim/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), make, coreutils, thorn.import("readline"), thorn.import("patchelf")],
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

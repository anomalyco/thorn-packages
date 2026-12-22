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
  requires: mac ? [] : [thorn.import("libc"), thorn.import("ncurses")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), make, coreutils, thorn.import("readline")],
  script: mac ? `
    ./configure --prefix=/usr/local --with-tlib=ncurses --disable-gui --without-x --disable-nls
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/vim"
    cp LICENSE "$out/share/licenses/vim/"
  ` : `
    ./configure --prefix="$out" --with-tlib=tinfo --disable-gui --without-x --disable-nls
    make
    make install
    mkdir -p "$out/share/licenses/vim"
    cp LICENSE "$out/share/licenses/vim/"
  `,
})

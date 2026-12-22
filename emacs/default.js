const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")

export default thorn.build({
  name: "emacs",
  requires: mac ? [] : [thorn.import("libc"), thorn.import("ncurses")],
  tools: mac ? [make] : [thorn.import("gcc"), make, thorn.import("coreutils"), thorn.import("readline")],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/emacs/emacs-${version}.tar.xz`,
  },
  script: mac ? `
    ./configure --prefix=/usr/local --without-all --without-x --without-ns --without-native-compilation --without-compress-install --with-dumping=none
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/emacs"
    cp COPYING "$out/share/licenses/emacs/"
  ` : `
    ./configure --prefix="$out" --without-all --without-x --without-native-compilation --without-compress-install --with-dumping=none
    make
    make install
    mkdir -p "$out/share/licenses/emacs"
    cp COPYING "$out/share/licenses/emacs/"
  `,
})

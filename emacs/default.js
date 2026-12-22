const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")

export default thorn.build({
  name: "emacs",
  tools: mac ? [make] : [thorn.import("gcc"), make, thorn.import("coreutils"), thorn.import("readline"), thorn.import("patchelf")],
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

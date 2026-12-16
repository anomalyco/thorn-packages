const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const readline = thorn.import("readline")
const patchelf = thorn.import("patchelf")

export default thorn.build({
  name: "emacs",
  version: "30.2",
  source: {
    url: "https://ftp.gnu.org/gnu/emacs/emacs-30.2.tar.xz",
    sha256: "b3f36f18a6dd2715713370166257de2fae01f9d38cfe878ced9b1e6ded5befd9",
  },
  tools: [gcc, make, coreutils, readline, patchelf],
  script: `
    ./configure --prefix="$out" --without-all --without-x --without-native-compilation --without-compress-install
    make -j8
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/emacs-30.2"
    mkdir -p "$out/share/licenses/emacs"
    cp COPYING "$out/share/licenses/emacs/"
  `,
})

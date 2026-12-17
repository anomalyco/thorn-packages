const version = thorn.version
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const readline = thorn.import("readline")
const patchelf = thorn.import("patchelf")

export default thorn.build({
  name: "emacs",
  tools: [gcc, make, coreutils, readline, patchelf],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/emacs/emacs-${version}.tar.xz`,
  },
  script: `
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

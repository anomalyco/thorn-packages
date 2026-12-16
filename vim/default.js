const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const readline = thorn.import("readline")
const patchelf = thorn.import("patchelf")

export default thorn.build({
  name: "vim",
  version: "9.1.1000",
  source: {
    url: "https://codeload.github.com/vim/vim/tar.gz/refs/tags/v9.1.1000",
    sha256: "c8ccd457bba5563513ab3e2088ad10d62b982682af9a9278686b48202b8c7697",
  },
  tools: [gcc, make, coreutils, readline, patchelf],
  script: `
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

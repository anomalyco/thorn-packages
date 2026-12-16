const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "xz",
  version: "5.4.1",
  source: {
    url: "https://github.com/tukaani-project/xz/releases/download/v5.4.1/xz-5.4.1.tar.xz",
    sha256: "5d9827aa1875b21c288f78864bb26d2650b436ea8d2cad364e4921eb6266a5a5",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls --disable-shared
    make -j6
    make install
    mkdir -p "$out/share/licenses/xz"
    cp COPYING "$out/share/licenses/xz/"
  `,
})

const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "gzip",
  version: "1.13",
  source: {
    url: "https://ftp.gnu.org/gnu/gzip/gzip-1.13.tar.xz",
    sha256: "7454eb6935db17c6655576c2e1b0fabefd38b4d0936e0f87f48cd062ce91a057",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out"
    make -j6
    make install
    mkdir -p "$out/share/licenses/gzip"
    cp COPYING "$out/share/licenses/gzip/"
  `,
})

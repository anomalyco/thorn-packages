const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "sed",
  version: "4.9",
  source: {
    url: "https://ftp.gnu.org/gnu/sed/sed-4.9.tar.xz",
    sha256: "6e226b732e1cd739464ad6862bd1a1aba42d7982922da7a53519631d24975181",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/sed"
    cp COPYING "$out/share/licenses/sed/"
  `,
})

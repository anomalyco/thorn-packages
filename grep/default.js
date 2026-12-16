const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "grep",
  version: "3.8",
  source: {
    url: "https://ftp.gnu.org/gnu/grep/grep-3.8.tar.xz",
    sha256: "498d7cc1b4fb081904d87343febb73475cf771e424fb7e6141aff66013abc382",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/grep"
    cp COPYING "$out/share/licenses/grep/"
  `,
})

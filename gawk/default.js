const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "gawk",
  version: "5.2.1",
  source: {
    url: "https://ftp.gnu.org/gnu/gawk/gawk-5.2.1.tar.xz",
    sha256: "673553b91f9e18cc5792ed51075df8d510c9040f550a6f74e09c9add243a7e4f",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/gawk"
    cp COPYING "$out/share/licenses/gawk/"
  `,
})

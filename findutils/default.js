const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "findutils",
  version: "4.9.0",
  source: {
    url: "https://ftp.gnu.org/gnu/findutils/findutils-4.9.0.tar.xz",
    sha256: "a2bfb8c09d436770edc59f50fa483e785b161a3b7b9d547573cb08065fd462fe",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/findutils"
    cp COPYING "$out/share/licenses/findutils/"
  `,
})

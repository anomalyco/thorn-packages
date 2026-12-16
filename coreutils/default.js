const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const make = thorn.import("make")

export default thorn.build({
  name: "coreutils",
  version: "9.1",
  source: {
    url: "https://ftp.gnu.org/gnu/coreutils/coreutils-9.1.tar.xz",
    sha256: "61a1f410d78ba7e7f37a5a4f50e6d1320aca33375484a3255eddf17a38580423",
  },
  requires: [libc],
  tools: [gcc, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/coreutils"
    cp COPYING "$out/share/licenses/coreutils/"
  `,
})

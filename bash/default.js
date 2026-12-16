const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "bash",
  version: "5.2.15",
  source: {
    url: "https://ftp.gnu.org/gnu/bash/bash-5.2.15.tar.gz",
    sha256: "13720965b5f4fc3a0d4b61dd37e7565c741da9a5be24edc2ae00182fc1b3588c",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/bash"
    cp COPYING "$out/share/licenses/bash/"
  `,
})

const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "tar",
  version: "1.34",
  source: {
    url: "https://ftp.gnu.org/gnu/tar/tar-1.34.tar.xz",
    sha256: "63bebd26879c5e1eea4352f0d03c991f966aeb3ddeb3c7445c902568d5411d28",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix="$out" --disable-nls
    make -j6
    make install
    mkdir -p "$out/share/licenses/tar"
    cp COPYING "$out/share/licenses/tar/"
  `,
})

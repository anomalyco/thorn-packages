const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const m4 = thorn.import("m4")

const version = thorn.version

export default thorn.build({
  name: "bison",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/bison/bison-${version}.tar.xz`,
  },
  requires: [libc, m4],
  tools: [gcc, coreutils, make, m4],
  sysroot: true,
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/bison"
    cp COPYING "$out/share/licenses/bison/"
  `,
})

const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "bzip2",
  version,
  source: {
    url: `https://sourceware.org/pub/bzip2/bzip2-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    make -f Makefile-libbz2_so CC=gcc CFLAGS="-fPIC -O2 -Wall"
    make CC=gcc CFLAGS="-fPIC -O2 -Wall" -j4
    mkdir -p "$out/bin" "$out/include" "$out/lib/x86_64-linux-gnu" "$out/share/licenses/bzip2"
    install -m755 bzip2 "$out/bin/"
    ln -s bzip2 "$out/bin/bunzip2"
    ln -s bzip2 "$out/bin/bzcat"
    install -m644 bzlib.h "$out/include/"
    install -m644 libbz2.a "$out/lib/x86_64-linux-gnu/"
    # Runtime shared libraries live in coreutils-bin; ship the development symlink only
    # so sysroot layers do not collide.
    ln -s libbz2.so.1.0 "$out/lib/x86_64-linux-gnu/libbz2.so"
    cp LICENSE "$out/share/licenses/bzip2/"
  `,
})

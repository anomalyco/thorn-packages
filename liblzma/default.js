const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "liblzma",
  version,
  source: {
    url: `https://github.com/tukaani-project/xz/releases/download/v${version}/xz-${version}.tar.xz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-nls --disable-doc --disable-scripts
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    libdir="$out/lib/x86_64-linux-gnu"
    major=$(ls "$libdir"/liblzma.so.*.* 2>/dev/null | head -1 | xargs basename | awk -F. '{print $3}')
    rm -f "$libdir"/liblzma.so "$libdir"/liblzma.so.*
    ln -s "liblzma.so.$major" "$libdir/liblzma.so"
    mkdir -p "$out/share/licenses/liblzma"
    cp COPYING "$out/share/licenses/liblzma/"
  `,
})

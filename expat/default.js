const version = thorn.version
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "expat",
  version,
  source: {
    url: `https://github.com/libexpat/libexpat/releases/download/R_${version.split(".").join("_")}/expat-${version}.tar.xz`,
  },
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --without-docbook --without-tests --without-examples --without-xmlwf
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/expat"
    cp COPYING "$out/share/licenses/expat/"
  `,
})

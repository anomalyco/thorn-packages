const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const make = thorn.import("make")

export default thorn.build({
  name: "expat",
  version,
  source: {
    url: `https://github.com/libexpat/libexpat/releases/download/R_${version.split(".").join("_")}/expat-${version}.tar.xz`,
  },
  tools: mac ? [make] : [thorn.import("gcc"), thorn.import("coreutils"), make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --without-docbook --without-tests --without-examples --without-xmlwf
    make -j6
    make install
    mkdir -p "$out/share/licenses/expat"
    cp COPYING "$out/share/licenses/expat/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --without-docbook --without-tests --without-examples --without-xmlwf
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/expat"
    cp COPYING "$out/share/licenses/expat/"
  `,
})

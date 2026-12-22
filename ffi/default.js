const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const make = thorn.import("make")

export default thorn.build({
  name: "ffi",
  version,
  source: {
    url: `https://github.com/libffi/libffi/releases/download/v${version}/libffi-${version}.tar.gz`,
  },
  tools: mac ? [make] : [thorn.import("gcc"), thorn.import("coreutils"), make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-multi-os-directory --disable-docs
    make -j6
    make install
    mkdir -p "$out/share/licenses/ffi"
    cp LICENSE "$out/share/licenses/ffi/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-multi-os-directory --disable-docs
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/ffi"
    cp LICENSE "$out/share/licenses/ffi/"
  `,
})

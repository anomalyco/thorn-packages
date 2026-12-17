const version = thorn.version
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "ffi",
  version,
  source: {
    url: `https://github.com/libffi/libffi/releases/download/v${version}/libffi-${version}.tar.gz`,
  },
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-multi-os-directory --disable-docs
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/ffi"
    cp LICENSE "$out/share/licenses/ffi/"
  `,
})

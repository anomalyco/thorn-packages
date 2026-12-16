const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "sqlite",
  version: "3.40.1",
  source: {
    url: "https://www.sqlite.org/2022/sqlite-autoconf-3400100.tar.gz",
    sha256: "2c5dea207fa508d765af1ef620b637dcb06572afa6f01f0815bd5bbf864b33d9",
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --disable-readline --disable-dynamic-extensions
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
  `,
})

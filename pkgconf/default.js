const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "pkgconf",
  version,
  source: {
    url: `https://distfiles.ariadne.space/pkgconf/pkgconf-${version}.tar.xz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  script: `
    ./configure --prefix="$out" --disable-shared --with-pkg-config-dir=/usr/lib/x86_64-linux-gnu/pkgconfig:/usr/lib/pkgconfig:/usr/share/pkgconfig
    make -j6
    make install
    ln -s pkgconf "$out/bin/pkg-config"
    mkdir -p "$out/share/licenses/pkgconf"
    cp COPYING "$out/share/licenses/pkgconf/"
  `,
})

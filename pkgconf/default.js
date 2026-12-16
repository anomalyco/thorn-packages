const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

export default thorn.build({
  name: "pkgconf",
  version: "1.8.1",
  source: {
    url: "https://distfiles.ariadne.space/pkgconf/pkgconf-1.8.1.tar.xz",
    sha256: "644361ada2942be05655d4452eb018791647c31bba429b287f1f68deb2dc6840",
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

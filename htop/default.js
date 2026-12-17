const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const ncurses = thorn.import("ncurses")
const pkgconf = thorn.import("pkgconf")
const patchelf = thorn.import("patchelf")

const version = thorn.version

export default thorn.build({
  name: "htop",
  version,
  source: {
    url: `https://github.com/htop-dev/htop/releases/download/${version}/htop-${version}.tar.xz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make, ncurses, pkgconf, patchelf],
  script: `
    ./configure --prefix=/usr
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib/x86_64-linux-gnu" "$out/share/licenses/htop"
    cp -L /usr/lib/x86_64-linux-gnu/libncursesw.so.6 /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/x86_64-linux-gnu/"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/htop"
    cp COPYING "$out/share/licenses/htop/"
  `,
})

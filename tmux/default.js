const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const bison = thorn.import("bison")
const ncurses = thorn.import("ncurses")
const libevent = thorn.import("libevent")
const pkgconf = thorn.import("pkgconf")
const patchelf = thorn.import("patchelf")

const version = thorn.version

export default thorn.build({
  name: "tmux",
  version,
  source: {
    url: `https://github.com/tmux/tmux/releases/download/${version}/tmux-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make, bison, ncurses, libevent, pkgconf, patchelf],
  script: `
    ./configure --prefix=/usr --disable-utempter
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib/x86_64-linux-gnu" "$out/share/licenses/tmux"
    cp -L /usr/lib/x86_64-linux-gnu/libevent_core-2.1.so.7 /usr/lib/x86_64-linux-gnu/libevent-2.1.so.7 /usr/lib/x86_64-linux-gnu/libncursesw.so.6 /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/x86_64-linux-gnu/"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/tmux"
    cp COPYING "$out/share/licenses/tmux/"
  `,
})

const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`tmux is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const bison = thorn.import("bison")
const ncurses = thorn.import("ncurses")
const libevent = thorn.import("libevent")
const pkgconf = thorn.import("pkgconf")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "tmux",
  version,
  source: {
    url: `https://github.com/tmux/tmux/releases/download/${version}/tmux-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [bison, coreutils, make, ncurses, libevent, pkgconf] : [gcc, coreutils, make, bison, ncurses, libevent, pkgconf, patchelf],
  env: mac ? { ncurses: ncurses.path(), libevent: libevent.path() } : {},
  script: mac ? `
    export PKG_CONFIG_PATH="$libevent/lib/pkgconfig:$ncurses/lib/pkgconfig"
    export CPPFLAGS="-I$libevent/include -I$ncurses/include"
    export LDFLAGS="-L$libevent/lib -L$ncurses/lib -Wl,-rpath,$out/lib"
    ./configure --prefix="$out" --disable-utempter
    make -j8
    make install
    mkdir -p "$out/share/licenses/tmux"
    cp COPYING "$out/share/licenses/tmux/"
  ` : `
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

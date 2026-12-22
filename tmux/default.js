const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const bison = thorn.import("bison")
const ncurses = thorn.import("ncurses")
const libevent = thorn.import("libevent")
const pkgconf = thorn.import("pkgconf")

export default thorn.build({
  name: "tmux",
  version,
  source: {
    url: `https://github.com/tmux/tmux/releases/download/${version}/tmux-${version}.tar.gz`,
  },
  requires: mac ? [libevent, ncurses] : [thorn.import("libc"), libevent, ncurses],
  tools: mac ? [bison, coreutils, make, ncurses, libevent, pkgconf] : [thorn.import("gcc"), coreutils, make, bison, ncurses, libevent, pkgconf],
  env: mac ? { ncurses: ncurses.path(), libevent: libevent.path() } : {},
  script: mac ? `
    export PKG_CONFIG_PATH="$libevent/lib/pkgconfig:$ncurses/lib/pkgconfig"
    export CPPFLAGS="-I$libevent/include -I$ncurses/include"
    export LDFLAGS="-L$libevent/lib -L$ncurses/lib"
    ./configure --prefix=/usr/local --disable-utempter
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/tmux"
    cp COPYING "$out/share/licenses/tmux/"
  ` : `
    ./configure --prefix=/usr --disable-utempter
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/tmux"
    cp COPYING "$out/share/licenses/tmux/"
  `,
})

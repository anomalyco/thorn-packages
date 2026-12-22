const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const ncurses = thorn.import("ncurses")

export default thorn.build({
  name: "readline",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/readline/readline-${version}.tar.gz`,
  },
  requires: mac ? [ncurses] : [thorn.import("libc"), ncurses],
  tools: mac ? [coreutils, make, ncurses] : [thorn.import("gcc"), coreutils, make, ncurses],
  sysroot: !mac,
  env: mac ? { ncurses: ncurses.path() } : {},
  script: mac ? `
    export FORCE_UNSAFE_CONFIGURE=1
    CFLAGS="-I$ncurses/include" LDFLAGS="-L$ncurses/lib" ./configure --prefix=/usr/local --with-curses --enable-shared
    make SHLIB_LIBS="-lncursesw"
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/readline"
    cp COPYING "$out/share/licenses/readline/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-curses --enable-shared
    make SHLIB_LIBS="-lncursesw -ltinfo"
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/readline"
    cp COPYING "$out/share/licenses/readline/"
  `,
})

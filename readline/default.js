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
    CFLAGS="-I$ncurses/include" LDFLAGS="-L$ncurses/lib" ./configure --prefix="$out" --with-curses --enable-shared
    make -j6 SHLIB_LIBS="-lncursesw"
    make install
    mkdir -p "$out/share/licenses/readline"
    cp COPYING "$out/share/licenses/readline/"
  ` : `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-curses --enable-shared
    make -j6 SHLIB_LIBS="-lncursesw -ltinfo"
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/readline"
    cp COPYING "$out/share/licenses/readline/"
  `,
})

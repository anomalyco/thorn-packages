const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const ncurses = thorn.import("ncurses")

const version = thorn.version

export default thorn.build({
  name: "readline",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/readline/readline-${version}.tar.gz`,
  },
  requires: [libc, ncurses],
  tools: [gcc, coreutils, make, ncurses],
  sysroot: true,
  script: `
    export FORCE_UNSAFE_CONFIGURE=1
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-curses --enable-shared
    make -j6 SHLIB_LIBS="-lncursesw -ltinfo"
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    libdir="$out/lib/x86_64-linux-gnu"
    major=$(ls "$libdir"/libreadline.so.*.* 2>/dev/null | head -1 | xargs basename | awk -F. '{print $3}')
    rm -f "$libdir"/libreadline.so "$libdir"/libreadline.so.* "$libdir"/libhistory.so "$libdir"/libhistory.so.*
    ln -s "libreadline.so.$major" "$libdir/libreadline.so"
    ln -s "libhistory.so.$major" "$libdir/libhistory.so"
    mkdir -p "$out/share/licenses/readline"
    cp COPYING "$out/share/licenses/readline/"
  `,
})

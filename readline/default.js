const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`readline is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const ncurses = thorn.import("ncurses")

export default thorn.build({
  name: "readline",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/readline/readline-${version}.tar.gz`,
  },
  requires: mac ? [ncurses] : [libc, ncurses],
  tools: mac ? [coreutils, make, ncurses] : [gcc, coreutils, make, ncurses],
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

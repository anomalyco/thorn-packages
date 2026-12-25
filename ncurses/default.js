const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "ncurses",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/ncurses/ncurses-${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    export CFLAGS="-O2 -fPIC"
    ./configure --prefix=/usr/local --without-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --enable-overwrite --enable-widec
    make
    stage_install /usr/local make DESTDIR="$out" install
    if [ -d "$out/lib/pkgconfig" ]; then sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc; fi
    mkdir -p "$out/share/licenses/ncurses"
    cp COPYING "$out/share/licenses/ncurses/"
  ` : `
    export LD_RUN_PATH='$ORIGIN:$ORIGIN/../lib/x86_64-linux-gnu'
    export CFLAGS="-O2 -fPIC"
    cp -a . "$TMPDIR/nc-normal"
    cp -a . "$TMPDIR/nc-wide"
    (cd "$TMPDIR/nc-normal" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --with-versioned-syms --disable-widec --with-termlib && make && stage_install /usr make DESTDIR="$out" install)
    (cd "$TMPDIR/nc-wide" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --with-versioned-syms --enable-widec && make && stage_install /usr make DESTDIR="$out" install)
    mkdir -p "$out/share/licenses/ncurses"
    cp COPYING "$out/share/licenses/ncurses/"
  `,
})

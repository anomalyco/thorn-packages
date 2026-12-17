const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")

const version = thorn.version

export default thorn.build({
  name: "ncurses",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/ncurses/ncurses-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make],
  sysroot: true,
  script: `
    export CFLAGS="-O2 -fPIC"
    cp -a . "$TMPDIR/nc-normal"
    cp -a . "$TMPDIR/nc-wide"
    (cd "$TMPDIR/nc-normal" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --disable-widec --with-termlib && make -j8 && make DESTDIR="$out" install)
    (cd "$TMPDIR/nc-wide" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --enable-widec && make -j8 && make DESTDIR="$out" install)
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    libdir="$out/lib/x86_64-linux-gnu"
    rm -f "$libdir"/lib*.so "$libdir"/lib*.so.*
    for a in "$libdir"/*.a; do
      name=$(basename "$a" .a)
      ln -s "$name.so.6" "$libdir/$name.so"
    done
    ln -sf libncurses.so.6 "$libdir/libcurses.so"
    mkdir -p "$out/share/licenses/ncurses"
    cp COPYING "$out/share/licenses/ncurses/"
  `,
})

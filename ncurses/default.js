const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`ncurses is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "ncurses",
  version,
  source: {
    url: `https://gnu.mirror.constant.com/ncurses/ncurses-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  sysroot: !mac,
  script: mac ? `
    export CFLAGS="-O2 -fPIC"
    ./configure --prefix="$out" --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --enable-overwrite --enable-widec
    make -j8
    make install
    mkdir -p "$out/share/licenses/ncurses"
    cp COPYING "$out/share/licenses/ncurses/"
  ` : `
    export CFLAGS="-O2 -fPIC"
    cp -a . "$TMPDIR/nc-normal"
    cp -a . "$TMPDIR/nc-wide"
    (cd "$TMPDIR/nc-normal" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --with-versioned-syms --disable-widec --with-termlib && make -j8 && make DESTDIR="$out" install)
    (cd "$TMPDIR/nc-wide" && ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-shared --with-normal --without-debug --without-ada --without-cxx --without-cxx-binding --without-manpages --enable-pc-files --with-pkg-config-libdir=/usr/lib/x86_64-linux-gnu/pkgconfig --enable-overwrite --with-versioned-syms --enable-widec && make -j8 && make DESTDIR="$out" install)
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/ncurses"
    cp COPYING "$out/share/licenses/ncurses/"
  `,
})

const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const ncurses = thorn.import("ncurses")
const pkgconf = thorn.import("pkgconf")

export default thorn.build({
  name: "htop",
  version,
  source: {
    url: `https://github.com/htop-dev/htop/releases/download/${version}/htop-${version}.tar.xz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [coreutils, make, ncurses, pkgconf] : [thorn.import("gcc"), coreutils, make, ncurses, pkgconf, thorn.import("patchelf")],
  env: mac ? { ncurses: ncurses.path() } : {},
  script: mac ? `
    export PKG_CONFIG_PATH="$ncurses/lib/pkgconfig"
    export CPPFLAGS="-I$ncurses/include"
    export LDFLAGS="-L$ncurses/lib -Wl,-rpath,$out/lib"
    ./configure --prefix="$out"
    make -j8
    make install
    mkdir -p "$out/share/licenses/htop"
    cp COPYING "$out/share/licenses/htop/"
  ` : `
    ./configure --prefix=/usr
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib/x86_64-linux-gnu" "$out/share/licenses/htop"
    cp -L /usr/lib/x86_64-linux-gnu/libncursesw.so.6 /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/x86_64-linux-gnu/"
    patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/htop"
    cp COPYING "$out/share/licenses/htop/"
  `,
})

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
  requires: mac ? [ncurses] : [thorn.import("libc"), ncurses],
  tools: mac ? [coreutils, make, ncurses, pkgconf] : [thorn.import("gcc"), coreutils, make, ncurses, pkgconf],
  env: mac ? { ncurses: ncurses.path() } : {},
  script: mac ? `
    export PKG_CONFIG_PATH="$ncurses/lib/pkgconfig"
    export CPPFLAGS="-I$ncurses/include"
    export LDFLAGS="-L$ncurses/lib"
    ./configure --prefix=/usr/local
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/htop"
    cp COPYING "$out/share/licenses/htop/"
  ` : `
    ./configure --prefix=/usr
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/htop"
    cp COPYING "$out/share/licenses/htop/"
  `,
})

const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const make = thorn.import("make")

export default thorn.build({
  name: "pkgconf",
  version,
  source: {
    url: `https://distfiles.ariadne.space/pkgconf/pkgconf-${version}.tar.xz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make] : [thorn.import("gcc"), thorn.import("coreutils"), make],
  script: mac ? `
    ./configure --prefix=/usr/local --disable-shared
    make
    stage_install /usr/local make DESTDIR="$out" install
    ln -s pkgconf "$out/bin/pkg-config"
    mkdir -p "$out/share/licenses/pkgconf"
    cp COPYING "$out/share/licenses/pkgconf/"
  ` : `
    ./configure --prefix="$out" --disable-shared --with-pkg-config-dir=/usr/lib/x86_64-linux-gnu/pkgconfig:/usr/lib/pkgconfig:/usr/share/pkgconfig
    make
    make install
    ln -s pkgconf "$out/bin/pkg-config"
    mkdir -p "$out/share/licenses/pkgconf"
    cp COPYING "$out/share/licenses/pkgconf/"
  `,
})

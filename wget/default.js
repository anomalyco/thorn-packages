const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")
const pkgconf = thorn.import("pkgconf")

const version = thorn.version

export default thorn.build({
  name: "wget",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/wget/wget-${version}.tar.gz`,
  },
  requires: mac ? [openssl, zlib] : [thorn.import("libc")],
  tools: mac ? [make, coreutils, openssl, zlib, pkgconf] : [thorn.import("gcc"), make, coreutils, openssl, zlib, thorn.import("patchelf"), pkgconf],
  env: mac ? { openssl: openssl.path(), zlib: zlib.path() } : {},
  script: mac ? `
    export PKG_CONFIG_PATH="$openssl/lib/pkgconfig:$zlib/lib/pkgconfig"
    export CPPFLAGS="-I$openssl/include -I$zlib/include"
    export LDFLAGS="-L$openssl/lib -L$zlib/lib"
    ./configure --prefix="$out" --disable-nls --disable-pcre --without-libpsl --without-libidn2 --disable-iri --without-libmetalink --with-ssl=openssl --disable-dependency-tracking
    make -j6
    make install
    mkdir -p "$out/share/licenses/wget"
    cp COPYING "$out/share/licenses/wget/"
  ` : `
    ./configure --prefix="$out" --disable-nls --disable-pcre --without-libpsl --without-libidn2 --disable-iri --without-libmetalink --with-ssl=openssl --disable-dependency-tracking
    make -j6
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,z}.so.* "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/wget"
    mkdir -p "$out/share/licenses/wget"
    cp COPYING "$out/share/licenses/wget/"
  `,
})

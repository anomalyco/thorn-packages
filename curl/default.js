const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")
const zstd = thorn.import("zstd")

export default thorn.build({
  name: "curl",
  version,
  source: {
    url: `https://curl.se/download/curl-${version}.tar.xz`,
  },
  requires: mac ? [openssl, zlib, zstd] : [thorn.import("libc"), openssl, zlib, zstd],
  tools: mac ? [coreutils, make, openssl, zlib, zstd] : [thorn.import("gcc"), coreutils, make, openssl, zlib, zstd],
  sysroot: !mac,
  env: mac ? { openssl: openssl.path(), zlib: zlib.path(), zstd: zstd.path() } : {},
  script: mac ? `
    CPPFLAGS="-I$openssl/include -I$zlib/include -I$zstd/include" LDFLAGS="-L$openssl/lib -L$zlib/lib -L$zstd/lib" ./configure --prefix=/usr/local --disable-shared --enable-static --with-openssl="$openssl" --with-zlib="$zlib" --with-zstd="$zstd" --without-libpsl --without-libidn2 --without-brotli --without-nghttp2 --without-libssh2 --without-rtmp --without-gssapi --without-ldap --without-librtmp --disable-ldap --disable-ldaps --disable-manual --disable-docs
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/curl"
    cp COPYING "$out/share/licenses/curl/"
  ` : `
    export LDFLAGS="-L/usr/lib/x86_64-linux-gnu"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-openssl=/usr --with-zlib=/usr --with-zstd=/usr --without-libpsl --without-libidn2 --without-brotli --without-nghttp2 --without-libssh2 --without-rtmp --without-gssapi --without-ldap --without-librtmp --disable-ldap --disable-ldaps --disable-manual --disable-docs
    make
    stage_install /usr make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/curl"
    cp COPYING "$out/share/licenses/curl/"
  `,
})

const libc = thorn.import("libc")
const gcc = thorn.import("gcc")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const patchelf = thorn.import("patchelf")
const openssl = thorn.import("openssl@3.0")
const zlib = thorn.import("zlib")
const zstd = thorn.import("zstd")

const version = thorn.version

export default thorn.build({
  name: "curl",
  version,
  source: {
    url: `https://curl.se/download/curl-${version}.tar.xz`,
  },
  requires: [libc, openssl, zlib, zstd],
  tools: [gcc, coreutils, make, openssl, zlib, zstd, patchelf],
  sysroot: true,
  script: `
    export LDFLAGS="-L/usr/lib/x86_64-linux-gnu"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --with-openssl=/usr --with-zlib=/usr --with-zstd=/usr --without-libpsl --without-libidn2 --without-brotli --without-nghttp2 --without-libssh2 --without-rtmp --without-gssapi --without-ldap --without-librtmp --disable-ldap --disable-ldaps --disable-manual --disable-docs
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/lib/runtime" "$out/share/licenses/curl"
    cp -L /usr/lib/x86_64-linux-gnu/libssl.so.* /usr/lib/x86_64-linux-gnu/libcrypto.so.* /usr/lib/x86_64-linux-gnu/libz.so.* /usr/lib/x86_64-linux-gnu/libzstd.so.* "$out/lib/runtime/"
    cp -L "$out/lib/x86_64-linux-gnu/libcurl.so.4" "$out/lib/runtime/libcurl.so.4"
    patchelf --set-rpath '$ORIGIN' "$out/lib/runtime/libcurl.so.4"
    patchelf --set-rpath '$ORIGIN/../lib/runtime' "$out/bin/curl"
    cp COPYING "$out/share/licenses/curl/"
  `,
})

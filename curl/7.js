const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`curl is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })
const openssl = thorn.import("openssl@3.0")
const zlib = thorn.import("zlib")
const zstd = thorn.import("zstd")

export default thorn.build({
  name: "curl",
  version,
  source: {
    url: `https://curl.se/download/curl-${version}.tar.xz`,
  },
  requires: mac ? [openssl, zlib, zstd] : [libc, openssl, zlib, zstd],
  tools: mac ? [coreutils, make, openssl, zlib, zstd] : [gcc, coreutils, make, openssl, zlib, zstd, patchelf],
  sysroot: !mac,
  env: mac ? { openssl: openssl.path(), zlib: zlib.path(), zstd: zstd.path() } : {},
  script: mac ? `
    CPPFLAGS="-I$openssl/include -I$zlib/include -I$zstd/include" LDFLAGS="-L$openssl/lib -L$zlib/lib -L$zstd/lib -Wl,-rpath,$out/lib" ./configure --prefix="$out" --with-openssl="$openssl" --with-zlib="$zlib" --with-zstd="$zstd" --without-libpsl --without-libidn2 --without-brotli --without-nghttp2 --without-libssh2 --without-rtmp --without-gssapi --without-ldap --without-librtmp --disable-ldap --disable-ldaps --disable-manual --disable-docs
    make -j8
    make install
    mkdir -p "$out/share/licenses/curl"
    cp COPYING "$out/share/licenses/curl/"
  ` : `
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

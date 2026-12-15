const version = !thorn.version || thorn.version === "3.13" ? "3.13.5" : thorn.version

export default thorn.build({
  name: "python",
  version,
  source: `https://www.python.org/ftp/python/${version}/Python-${version}.tar.xz`,
  tools: ["sdk"],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/lib{ssl,crypto}.so.[0-9]* "$out/lib/runtime/"
    cp -L /usr/lib/{libsqlite3.so.0,libffi.so.8} "$out/lib/runtime/"
    cp -L /usr/lib/{libncursesw.so.6,libpanelw.so.6,libreadline.so.8} "$out/lib/runtime/"
    cp -L /usr/lib/{libbz2.so.1.0,liblzma.so.5,libz.so.1,libzstd.so.1} "$out/lib/runtime/"
    cp -L /usr/lib/{libbrotlicommon.so.1,libbrotlidec.so.1,libbrotlienc.so.1} "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    # CPython 3.13 uses OpenSSL 3, including on Arch with 4 as the system default.
    if test -d /usr/include/openssl-3; then
      mkdir -p /build/openssl/lib
      ln -s /usr/include/openssl-3 /build/openssl/include
      ln -s /usr/lib/libcrypto.so.3 /build/openssl/lib/libcrypto.so
      ln -s /usr/lib/libssl.so.3 /build/openssl/lib/libssl.so
      ./configure --prefix="$out" --without-ensurepip --with-openssl=/build/openssl
    else
      ./configure --prefix="$out" --without-ensurepip
    fi
    make -j8
    make install
    ln -s python3 "$out/bin/python"
  `,
})

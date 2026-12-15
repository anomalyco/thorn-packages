const version = !thorn.version || thorn.version === "2" ? "2.49.0" : thorn.version

export default thorn.build({
  name: "git",
  version,
  tools: ["sdk"],
  source: {
    url: `https://www.kernel.org/pub/software/scm/git/git-${version}.tar.xz`,
    checksums: "https://www.kernel.org/pub/software/scm/git/sha256sums.asc",
  },
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/lib{ssl,crypto}.so.[0-9]* "$out/lib/runtime/"
    cp -L /usr/lib/{libcurl.so.4,libexpat.so.1,libz.so.1,libzstd.so.1} "$out/lib/runtime/"
    cp -L /usr/lib/{libssh2.so.1,libkeyutils.so.1} "$out/lib/runtime/"
    cp -L /usr/lib/{libbrotlicommon.so.1,libbrotlidec.so.1,libbrotlienc.so.1} "$out/lib/runtime/"
    cp -L /usr/lib/{libidn2.so.0,libpsl.so.5,libunistring.so.5} "$out/lib/runtime/"
    cp -L /usr/lib/{libnghttp2.so.14,libnghttp3.so.9,libngtcp2.so.16,libngtcp2_crypto_ossl.so.0} "$out/lib/runtime/"
    cp -L /usr/lib/{libcom_err.so.2,libgssapi_krb5.so.2,libk5crypto.so.3,libkrb5.so.3,libkrb5support.so.0} "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    make -j8 prefix="$out" NO_RUST=YesPlease NO_TCLTK=YesPlease NO_GETTEXT=YesPlease NO_PERL=YesPlease NO_PYTHON=YesPlease \
      CURL_CONFIG=/usr/bin/curl-config all install
  `,
})

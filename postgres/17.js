const version = !thorn.version || thorn.version === "17" ? "17.5" : thorn.version
const url = `https://ftp.postgresql.org/pub/source/v${version}/postgresql-${version}.tar.bz2`

export default thorn.build({
  name: "postgres",
  version,
  source: { url, checksums: `${url}.sha256` },
  tools: ["sdk"],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/libz.so.1 "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --without-icu --without-readline
    make -j8
    make install
  `,
})

const native = thorn.import("../lib/native.js")
const release = thorn.import("../lib/version.js")

const version = release(thorn.version, "17.5")
const url = `https://ftp.postgresql.org/pub/source/v${version}/postgresql-${version}.tar.bz2`

export default native({
  name: "postgres",
  version,
  libraries: ["libz.so.1"],
  source: { url, checksums: `${url}.sha256` },
  script: `
    ./configure --prefix="$out" --without-icu --without-readline
    make -j8
    make install
  `,
})

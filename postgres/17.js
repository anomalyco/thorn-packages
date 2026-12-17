// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error("postgres is only available for linux-amd64, not " + thorn.platform)
const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const perl = thorn.import("perl")
const bison = thorn.import("bison")
const flex = thorn.import("flex")
const m4 = thorn.import("m4")

const version = thorn.version
const url = `https://ftp.postgresql.org/pub/source/v${version}/postgresql-${version}.tar.bz2`

export default thorn.build({
  name: "postgres",
  version,
  source: { url, checksums: `${url}.sha256` },
  tools: [gcc, zlib, make, coreutils, perl, bison, flex, m4],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/libz.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --without-icu --without-readline
    make -j8
    make install
    mkdir -p "$out/share/licenses/postgres"
    cp COPYRIGHT "$out/share/licenses/postgres/"
  `,
})

const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const pkgconf = thorn.import("pkgconf")
const openssl = thorn.import("openssl")
const sqlite = thorn.import("sqlite")
const ffi = thorn.import("ffi")
const readline = thorn.import("readline")
const compression = thorn.import("compression")

const version = thorn.version

export default thorn.build({
  name: "python",
  version,
  source: `https://www.python.org/ftp/python/${version}/Python-${version}.tar.xz`,
  tools: [gcc, make, coreutils, pkgconf, openssl, sqlite, ffi, readline, compression],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,sqlite3,ffi,ncursesw,panelw,readline,tinfo,bz2,lzma,z}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --without-ensurepip
    make -j8
    make install
    ln -s python3 "$out/bin/python"
  `,
})

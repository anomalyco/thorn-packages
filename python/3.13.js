// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error("python is only available for linux-amd64, not " + thorn.platform)
const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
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
  source: {
    url: `https://www.python.org/ftp/python/${version}/Python-${version}.tar.xz`,
  },
  tools: [gcc, zlib, make, coreutils, pkgconf, openssl, sqlite, ffi, readline, compression],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,sqlite3,ffi,ncursesw,panelw,readline,tinfo,bz2,lzma,z}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --without-ensurepip
    make -j8
    make install
    ln -s python3 "$out/bin/python"
    mkdir -p "$out/share/licenses/python"
    cp LICENSE "$out/share/licenses/python/"
  `,
})

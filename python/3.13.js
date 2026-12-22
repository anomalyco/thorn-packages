// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const pkgconf = thorn.import("pkgconf")
const openssl = thorn.import("openssl@3")
const sqlite = thorn.import("sqlite")
const ffi = thorn.import("ffi")
const readline = thorn.import("readline")
const ncurses = thorn.import("ncurses")
const compression = thorn.import("compression")

const version = thorn.version

export default thorn.build({
  name: "python",
  version,
  source: {
    url: `https://www.python.org/ftp/python/${version}/Python-${version}.tar.xz`,
  },
  requires: [thorn.import("libc"), zlib, openssl, sqlite, ffi, readline, ncurses, compression],
  tools: [gcc, zlib, make, coreutils, pkgconf, openssl, sqlite, ffi, readline, ncurses, compression],
  script: `
    ./configure --prefix="$out" --without-ensurepip
    make
    make install
    ln -s python3 "$out/bin/python"
    mkdir -p "$out/share/licenses/python"
    cp LICENSE "$out/share/licenses/python/"
  `,
})

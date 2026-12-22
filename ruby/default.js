// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
const yaml = thorn.import("libyaml-bootstrap@20261215T082954Z")

const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
const gmp = thorn.import("gmp")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const pkgconf = thorn.import("pkgconf")
const openssl = thorn.import("openssl")
const ffi = thorn.import("ffi")
const libc = thorn.import("libc")
// libcrypt lives in the libc seed; expose its runtime library separately so
// the RPATH does not point at the seed's glibc directory.
const libcrypt = thorn.compose({
  "lib/libcrypt.so.1.1.0": libc.path("lib/x86_64-linux-gnu/libcrypt.so.1.1.0"),
  "lib/libcrypt.so.1": libc.path("lib/x86_64-linux-gnu/libcrypt.so.1"),
})

const version = thorn.version
const series = version.split(".").slice(0, 2).join(".")

export default thorn.build({
  name: "ruby",
  version,
  source: {
    url: `https://cache.ruby-lang.org/pub/ruby/${series}/ruby-${version}.tar.xz`,
  },
  requires: [libcrypt, libc, zlib, openssl, ffi, gmp, yaml],
  tools: [gcc, zlib, gmp, make, coreutils, pkgconf, openssl, ffi, yaml],
  script: `
    ./configure --prefix="$out" --disable-install-doc --disable-yjit --disable-dtrace debugflags=-g0
    make
    make install
    mkdir -p "$out/share/licenses/ruby"
    cp COPYING "$out/share/licenses/ruby/"
  `,
})

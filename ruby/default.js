// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error(`ruby is only available for linux-amd64, not ${thorn.platform}`)
const yaml = thorn.import("libyaml-bootstrap@20261215T082954Z")

const gcc = thorn.import("gcc")
const zlib = thorn.import("zlib")
const gmp = thorn.import("gmp")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const pkgconf = thorn.import("pkgconf")
const openssl = thorn.import("openssl")
const ffi = thorn.import("ffi")

const version = thorn.version
const series = version.split(".").slice(0, 2).join(".")

export default thorn.build({
  name: "ruby",
  version,
  source: {
    url: `https://cache.ruby-lang.org/pub/ruby/${series}/ruby-${version}.tar.xz`,
  },
  tools: [gcc, zlib, gmp, make, coreutils, pkgconf, openssl, ffi, yaml],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,crypt,z,ffi,yaml-0,gmp}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"
    ./configure --prefix="$out" --disable-install-doc --disable-yjit --disable-dtrace debugflags=-g0
    make -j8
    make install
    mkdir -p "$out/share/licenses/ruby"
    cp COPYING "$out/share/licenses/ruby/"
  `,
})

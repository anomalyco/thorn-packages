if (thorn.platform !== "linux-amd64") throw new Error(`ruby is only available for linux-amd64, not ${thorn.platform}`)
const yaml = thorn.unpack({
  name: "libyaml",
  version: "0.2.5",
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/liby/libyaml/libyaml-dev_0.2.5-1_amd64.deb", sha256: "429a3853453346d971b7a6abc3a9dde4a7bb37ead65685de0eb031871b33b8e2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/liby/libyaml/libyaml-0-2_0.2.5-1_amd64.deb", sha256: "207b539919a47c85bcf738677f0ccf5bbac9844f2d3f158696f518be4c4ba6c4", prefix: "deb" },
  ],
})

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

// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error(`erlang is only available for linux-amd64, not ${thorn.platform}`)
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const perl = thorn.import("perl")
const openssl = thorn.import("openssl")
const zlib = thorn.import("zlib")
const compression = thorn.import("compression")
const readline = thorn.import("readline")

const version = thorn.version

export default thorn.build({
  name: "erlang",
  version,
  source: {
    url: `https://github.com/erlang/otp/releases/download/OTP-${version}/otp_src_${version}.tar.gz`,
  },
  tools: [gcc, make, coreutils, perl, openssl, zlib, compression, readline],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,z,tinfo}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --with-ssl --without-javac --without-wx --without-debugger --without-observer --without-et --without-megaco --without-odbc --without-jinterface --without-diameter --without-snmp --without-common_test
    make -j4
    make install
    mkdir -p "$out/share/licenses/erlang"
    cp LICENSE.txt "$out/share/licenses/erlang/"
  `,
})

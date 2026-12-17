// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error(`php is only available for linux-amd64, not ${thorn.platform}`)
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const pkgconf = thorn.import("pkgconf")
const zlib = thorn.import("zlib")
const openssl = thorn.import("openssl")

const version = thorn.version

export default thorn.build({
  name: "php",
  version,
  source: {
    url: `https://www.php.net/distributions/php-${version}.tar.xz`,
  },
  tools: [gcc, make, coreutils, pkgconf, zlib, openssl],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{ssl,crypto,z}.so.* "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    ./configure --prefix="$out" --disable-all --enable-cli --disable-cgi --disable-fpm --disable-phpdbg --disable-embed --without-pear --with-openssl --with-zlib
    make -j4
    make install
    mkdir -p "$out/share/licenses/php"
    cp LICENSE "$out/share/licenses/php/"
  `,
})

// Linux-only: uses the Debian x86-64 sysroot tool packages and /usr/lib/x86_64-linux-gnu runtime libraries.
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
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
  requires: [thorn.import("libc"), zlib, openssl],
  tools: [gcc, make, coreutils, pkgconf, zlib, openssl],
  script: `
    ./configure --prefix="$out" --disable-all --enable-cli --disable-cgi --disable-fpm --disable-phpdbg --disable-embed --without-pear --with-openssl --with-zlib
    make
    make install
    mkdir -p "$out/share/licenses/php"
    cp LICENSE "$out/share/licenses/php/"
  `,
})

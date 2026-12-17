const libc = thorn.import("libc")
const gcc = thorn.import("gcc")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const perl = thorn.import("perl")
const patchelf = thorn.import("patchelf")

const version = thorn.version

export default thorn.build({
  name: "openssl",
  version,
  source: {
    url: `https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, coreutils, make, perl, patchelf],
  sysroot: true,
  script: `
    ./Configure linux-x86_64 --prefix=/usr --libdir=lib/x86_64-linux-gnu --openssldir=/usr/etc/ssl shared no-tests
    make -j8
    make DESTDIR="$out" install_sw
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    patchelf --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/openssl"
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  `,
})

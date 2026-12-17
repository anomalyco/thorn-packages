const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`openssl is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")
const perl = thorn.import("perl")
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

export default thorn.build({
  name: "openssl",
  version,
  source: {
    url: `https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [coreutils, make, perl] : [gcc, coreutils, make, perl, patchelf],
  sysroot: !mac,
  script: mac ? `
    ./Configure darwin64-arm64-cc --prefix="$out" --openssldir="$out/etc/ssl" shared no-tests
    make -j8
    make install_sw
    mkdir -p "$out/share/licenses/openssl"
    cp LICENSE "$out/share/licenses/openssl/" 2>/dev/null || cp LICENSE.txt "$out/share/licenses/openssl/"
  ` : `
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

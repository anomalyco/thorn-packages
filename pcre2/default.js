const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`pcre2 is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

export default thorn.build({
  name: "pcre2",
  version,
  source: {
    url: `https://github.com/PCRE2Project/pcre2/releases/download/pcre2-${version}/pcre2-${version}.tar.gz`,
  },
  tools: mac ? [coreutils, make] : [gcc, make, coreutils],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix=/usr/local --disable-shared --enable-static --disable-pcre2-16 --disable-pcre2-32 --disable-pcre2grep-jit
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc
    sed -i '' 's|^prefix=.*|prefix=$(cd "$(dirname "$0")/.."; pwd)|' "$out/bin/pcre2-config"
    mkdir -p "$out/share/licenses/pcre2"
    cp LICENCE.md "$out/share/licenses/pcre2/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --enable-shared --disable-static --disable-pcre2-16 --disable-pcre2-32 --disable-pcre2grep-jit
    make -j8
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/pcre2"
    cp LICENCE.md "$out/share/licenses/pcre2/"
  `,
})

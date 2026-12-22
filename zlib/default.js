const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "zlib",
  version,
  source: {
    url: `https://github.com/madler/zlib/releases/download/v${version}/zlib-${version}.tar.gz`,
  },
  tools: mac ? [make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix=/usr/local --static
    make -j6
    make test
    make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    sed -i '' 's|^prefix=.*|prefix=\${pcfiledir}/../..|' "$out"/lib/pkgconfig/*.pc
    mkdir -p "$out/share/licenses/zlib"
    cp LICENSE "$out/share/licenses/zlib/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu
    make -j6
    make test
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/zlib"
    cp LICENSE "$out/share/licenses/zlib/"
  `,
})

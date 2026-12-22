const mac = thorn.platform === "darwin-arm64"
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version

export default thorn.build({
  name: "file",
  version,
  source: {
    url: `https://astron.com/pub/file/file-${version}.tar.gz`,
  },
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
  script: `
    ./configure --prefix="$out" --disable-shared --enable-static --disable-bzlib --disable-zlib --disable-xzlib --disable-zstd
    make -j4
    make install
    mkdir -p "$out/share/licenses/file"
    cp COPYING "$out/share/licenses/file/"
  `,
})

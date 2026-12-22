const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`make is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const libc = thorn.import("libc", { platform: "linux-amd64" })
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })

// On macOS Thorn's build sandbox provides Apple's Command Line Tools; Linux uses the pinned bootstrap.
// macOS builds install to /usr/local under $out: they can't record the temporary $out.
export default thorn.build({
  name: "make",
  requires: mac ? [] : [libc],
  tools: mac ? [] : [gcc],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/make/make-${version}.tar.gz`,
  },
  script: mac ? `
    ./configure --prefix=/usr/local --disable-dependency-tracking --disable-nls --without-guile
    sh build.sh
    ./make -j4
    ./make DESTDIR="$out" install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
    mkdir -p "$out/share/licenses/make"
    cp COPYING "$out/share/licenses/make/"
  ` : `
    ./configure --prefix="$out" --disable-dependency-tracking --disable-nls --without-guile
    sh build.sh
    ./make -j4
    ./make install
    mkdir -p "$out/share/licenses/make"
    cp COPYING "$out/share/licenses/make/"
  `,
})

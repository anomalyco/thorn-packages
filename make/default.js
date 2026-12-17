const version = thorn.version
const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")

export default thorn.build({
  name: "make",
  requires: [libc],
  tools: [gcc],
  version,
  source: {
    url: `https://mirror.csclub.uwaterloo.ca/gnu/make/make-${version}.tar.gz`,
  },
  script: `
    ./configure --prefix="$out" --disable-dependency-tracking --disable-nls --without-guile
    sh build.sh
    ./make -j4
    ./make install
    mkdir -p "$out/share/licenses/make"
    cp COPYING "$out/share/licenses/make/"
  `,
})

const libc = thorn.import("libc")
const gcc = thorn.import("gcc-bootstrap")

export default thorn.build({
  name: "make",
  version: "4.3",
  source: {
    url: "https://ftp.gnu.org/gnu/make/make-4.3.tar.gz",
    sha256: "e05fdde47c5f7ca45cb697e973894ff4f5d79e13b750ed57d7b66d8defc78e19",
  },
  requires: [libc],
  tools: [gcc],
  script: `
    ./configure --prefix="$out" --disable-dependency-tracking --disable-nls --without-guile
    sh build.sh
    ./make -j4
    ./make install
    mkdir -p "$out/share/licenses/make"
    cp COPYING "$out/share/licenses/make/"
  `,
})

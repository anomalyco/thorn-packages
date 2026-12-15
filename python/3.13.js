const native = thorn.import("../lib/native.js")
const release = thorn.import("../lib/version.js")

const version = release(thorn.version, "3.13.5")

export default native({
  name: "python",
  version,
  libraries: ["libsqlite3.so.0","libssl.so.3","libcrypto.so.3","libbz2.so.1.0","libffi.so.8","liblzma.so.5","libncursesw.so.6","libpanelw.so.6","libreadline.so.8","libz.so.1"],
  source: `https://www.python.org/ftp/python/${version}/Python-${version}.tar.xz`,
  script: `
    ./configure --prefix="$out" --without-ensurepip
    make -j8
    make install
    ln -s python3 "$out/bin/python"
  `,
})

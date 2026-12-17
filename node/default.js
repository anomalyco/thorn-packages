if (thorn.platform !== "linux-amd64") throw new Error(`node builds from source only on linux-amd64; use node-bin on ${thorn.platform}`)
const clang = thorn.import("clang-bootstrap")
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const python = thorn.import("python")
const perl = thorn.import("perl")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")

const version = thorn.version

export default thorn.build({
  name: "node",
  version,
  source: {
    url: `https://nodejs.org/dist/v${version}/node-v${version}.tar.xz`,
    checksums: `https://nodejs.org/dist/v${version}/SHASUMS256.txt`,
  },
  tools: [clang, gxx, make, coreutils, python, perl, patchelf, cxxruntime],
  script: `
    mkdir -p "$out/lib/runtime"
    cp -L /usr/lib/x86_64-linux-gnu/lib{atomic.so.1,gcc_s.so.1,stdc++.so.6} "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"
    export PYTHON="$(command -v python3)"
    export CC=clang
    export CXX=clang++-19
    ./configure --prefix="$out" --without-lief
    make -j4
    make install
    patchelf --set-rpath '$ORIGIN/../lib/runtime' "$out/bin/node"
    mkdir -p "$out/share/licenses/node"
    cp LICENSE "$out/share/licenses/node/"
  `,
})

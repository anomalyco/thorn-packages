const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`node is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const clang = thorn.import("clang-bootstrap", { platform: "linux-amd64" })
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const python = thorn.import("python", { platform: "linux-amd64" })
const perl = thorn.import("perl", { platform: "linux-amd64" })
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "node",
  version,
  source: {
    url: `https://nodejs.org/dist/v${version}/node-v${version}.tar.xz`,
    checksums: `https://nodejs.org/dist/v${version}/SHASUMS256.txt`,
  },
  tools: mac ? [make, coreutils] : [clang, gxx, make, coreutils, python, perl, patchelf, cxxruntime],
  script: mac ? `
    export PYTHON="$(command -v python3)"
    export CC=clang
    export CXX=clang++
    ./configure --prefix="$out" --without-lief
    make -j8
    make install
    mkdir -p "$out/share/licenses/node"
    cp LICENSE "$out/share/licenses/node/"
  ` : `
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

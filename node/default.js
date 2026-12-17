const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`node is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const clang = thorn.import("clang-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const python = thorn.import("python", { platform: "linux-amd64" })
const perl = thorn.import("perl", { platform: "linux-amd64" })
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })

const version = thorn.version
const [major, minor] = version.split(".").map(Number)
// Node 25.5 added LIEF and its --without-lief switch; older configure scripts reject it.
const lief = major > 25 || (major === 25 && minor >= 5) ? " --without-lief" : ""

export default thorn.build({
  name: "node",
  version,
  source: {
    url: `https://nodejs.org/dist/v${version}/node-v${version}.tar.xz`,
    checksums: `https://nodejs.org/dist/v${version}/SHASUMS256.txt`,
  },
  tools: mac ? [] : [clang, gcc, make, coreutils, python, perl, patchelf],
  script: mac ? `
    export PYTHON="$(command -v python3)"
    export CC=clang
    export CXX=clang++
    ./configure --prefix="$out"${lief}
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
    ./configure --prefix="$out"${lief}
    make -j4
    make install
    patchelf --set-rpath '$ORIGIN/../lib/runtime' "$out/bin/node"
    mkdir -p "$out/share/licenses/node"
    cp LICENSE "$out/share/licenses/node/"
  `,
})

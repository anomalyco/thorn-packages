// Linux-only: uses the Linux C++ bootstrap compiler and Linux runtime libraries.
if (thorn.platform !== "linux-amd64") throw new Error(`duckdb is only available for linux-amd64, not ${thorn.platform}`)
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const python = thorn.import("python")
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z")
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")

const version = thorn.version

export default thorn.build({
  name: "duckdb",
  version,
  source: {
    url: `https://github.com/duckdb/duckdb/archive/refs/tags/v${version}.tar.gz`,
  },
  tools: [cmake, ninja, python, gxx, coreutils, patchelf, cxxruntime],
  script: `
    mkdir -p "$out/lib/runtime" "$out/bin"
    cp -L /usr/lib/x86_64-linux-gnu/lib{atomic.so.1,gcc_s.so.1,stdc++.so.6} "$out/lib/runtime/"
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib/runtime"

    cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX="$out" -DDUCKDB_EXPLICIT_VERSION="v${version}" -DBUILD_UNITTESTS=OFF -DENABLE_EXTENSION_LOAD=OFF -DENABLE_BUILTIN_HTTPLIB=OFF
    ninja -C build -j 4 shell
    cp build/duckdb "$out/bin/duckdb"
    chmod 755 "$out/bin/duckdb"
    patchelf --set-rpath '$ORIGIN/../lib/runtime' "$out/bin/duckdb"
    mkdir -p "$out/share/licenses/duckdb"
    cp LICENSE "$out/share/licenses/duckdb/"
  `,
})

// Linux-only: uses the Linux C++ bootstrap compiler and Linux runtime libraries.
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const python = thorn.import("python")
const gcc = thorn.import("gcc")
const coreutils = thorn.import("coreutils")

const version = thorn.version

export default thorn.build({
  name: "duckdb",
  version,
  source: {
    url: `https://github.com/duckdb/duckdb/archive/refs/tags/v${version}.tar.gz`,
  },
  requires: [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: [cmake, ninja, python, gcc, coreutils],
  script: `
    cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_INSTALL_PREFIX="$out" -DDUCKDB_EXPLICIT_VERSION="v${version}" -DBUILD_UNITTESTS=OFF -DENABLE_EXTENSION_LOAD=OFF -DENABLE_BUILTIN_HTTPLIB=OFF
    ninja -C build -j "$THORN_CORES" shell
    mkdir -p "$out/bin" "$out/share/licenses/duckdb"
    cp build/duckdb "$out/bin/duckdb"
    chmod 755 "$out/bin/duckdb"
    cp LICENSE "$out/share/licenses/duckdb/"
  `,
})

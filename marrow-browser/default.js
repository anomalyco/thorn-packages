const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// Earlier releases only define a Linux FFI link section in package.blood.
if (mac && /^0\.[123]\./.test(version)) throw new Error("Marrow needs 0.4 or later on macOS")

// Dependency pins from package.lock and tools/vendor_boringssl.sh.
// Check both against the requested source before compiling.
const blood = thorn.import("blood@0.0.25")
const compiler = "0.0.25"
const revision = "f24cd3cd5e22fcfda0080cfe2da127db5b26e8d3"
const utils = mac ? [] : [thorn.import("coreutils")]
const go = thorn.import("go")
const sqlite = mac ? null : thorn.import("sqlite")

const ssl = thorn.build({
  name: "marrow-browser-boringssl",
  version: revision,
  source: {
    url: `https://github.com/google/boringssl/archive/${revision}.tar.gz`,
    sha256: "289e4feb952fc0d9007e2ad546a86d8a059110c0f5dae717915b4c97e832a1ef",
  },
  tools: [thorn.import("cmake"), thorn.import("ninja"), go, ...utils,
    ...(mac ? [] : [thorn.import("gcc"), thorn.import("perl")])],
  env: { GOROOT: go.path(), GOPROXY: "off", GOTOOLCHAIN: "local" },
  script: `
    cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DBUILD_TESTING=OFF \\
      -DCMAKE_POSITION_INDEPENDENT_CODE=ON ${mac ? "-DCMAKE_OSX_DEPLOYMENT_TARGET=15.0" : ""}
    cmake --build build --target ssl crypto --parallel "$THORN_CORES"
    mkdir -p "$out/include" "$out/lib"
    cp -R include/openssl "$out/include/"
    cp build/libssl.a build/libcrypto.a "$out/lib/"
    cp LICENSE "$out/"
  `,
})

// .Blood dependencies normally require a network fetch. Stage their sources
// as workspace members from the same release as the compiler instead.
const packages = thorn.build({
  name: "marrow-browser-blood-packages",
  version: compiler,
  source: { url: `https://github.com/anomalyco/blood/archive/refs/tags/v${compiler}.tar.gz` },
  tools: utils,
  script: `
    mkdir -p "$out/pkg"
    cp -R pkg/html pkg/time pkg/verify "$out/pkg/"
    cp LICENSE THIRD-PARTY-NOTICES.md UNICODE-LICENSE.txt "$out/"
  `,
})

export default thorn.build({
  name: "marrow-browser",
  version,
  source: { url: `https://github.com/New1Direction/marrow/archive/refs/tags/v${version}.tar.gz` },
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: [blood, ssl, packages, ...utils, ...(mac ? [] : [
    sqlite, thorn.import("clang-bootstrap"), thorn.import("sed"), thorn.import("grep"),
  ])],
  env: { SSL: ssl.path(), PKGS: packages.path(), BLOOD_CPU: "generic",
    ...(mac ? {} : { SQLITE: sqlite.path() }) },
  script: `
    grep -qx 'rev=${revision}' tools/vendor_boringssl.sh
    grep -Fq 'ref: "refs/tags/v${compiler}"' package.lock
    if grep 'ref:' package.lock | grep -Fv 'ref: "refs/tags/v${compiler}"'; then exit 1; fi
    mkdir -p native/vendor "$out/bin"
    cp -R "$SSL/include" "$SSL/lib" native/vendor/
    # Blood's FFI manifest searches native/vendor. macOS uses the SDK's SQLite.
    if [ -n "\${SQLITE:-}" ]; then
      chmod u+w native/vendor/include native/vendor/lib
      cp "$SQLITE/include/sqlite3.h" native/vendor/include/
      cp "$SQLITE/lib/x86_64-linux-gnu/libsqlite3.a" native/vendor/lib/
    fi
    cp -R "$PKGS/pkg" .
    chmod -R u+w pkg
    if [ ! -f workspace.blood ]; then echo 'Workspace { members: ["."] }' > workspace.blood; fi
    sed 's@members: \\[@members: ["pkg/*" @' workspace.blood > workspace.tmp
    mv workspace.tmp workspace.blood
    for f in package.blood libs/*/package.blood; do
      [ -f "$f" ] || continue
      sed 's/, source: \\.Blood//g' "$f" > manifest.tmp
      mv manifest.tmp "$f"
    done
    rm package.lock
    export BLOOD_JOBS="$THORN_CORES" B2_JOBS="$THORN_CORES"
    work=$(mktemp -d)
    blood --db "$work/db" build marrow.main --opt=s -o "$out/bin/marrow"
    blood --db "$work/db" build marrow.daemon.main --opt=s -o "$out/bin/marrowd"
    licenses="$out/share/licenses/marrow-browser"
    mkdir -p "$licenses/blood" "$licenses/boringssl"
    cp LICENSE "$licenses/"
    if [ -f THIRD_PARTY_NOTICES.md ]; then cp THIRD_PARTY_NOTICES.md "$licenses/"; fi
    # Bundled libraries ship their own licenses and attribution notices.
    for notice in libs/*/LICENSE libs/*/THIRD_PARTY_NOTICES.md; do
      [ -f "$notice" ] || continue
      mkdir -p "$licenses/\${notice%/*}"
      cp "$notice" "$licenses/$notice"
    done
    cp "$SSL/LICENSE" "$licenses/boringssl/"
    cp "$PKGS/LICENSE" "$PKGS/THIRD-PARTY-NOTICES.md" "$PKGS/UNICODE-LICENSE.txt" "$licenses/blood/"
  `,
})

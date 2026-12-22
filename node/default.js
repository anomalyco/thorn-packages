const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.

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
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime"), thorn.import("coreutils")],
  tools: mac ? [] : [thorn.import("clang-bootstrap@20261215T082954Z"), thorn.import("gcc"), thorn.import("make"), thorn.import("coreutils"), thorn.import("python"), thorn.import("perl"), thorn.import("patchelf")],
  script: mac ? `
    export PYTHON="$(command -v python3)"
    export CC=clang
    export CXX=clang++
    # GYP asks xcodebuild or pkgutil for the toolchain version; neither is in the sandbox.
    mkdir -p "$TMPDIR/xcode"
    printf '#!/bin/sh\n[ "$1" = -version ] || exit 1\necho "Xcode %s"\necho "Build version CLT"\n' "$(xcrun --show-sdk-version)" > "$TMPDIR/xcode/xcodebuild"
    chmod +x "$TMPDIR/xcode/xcodebuild"
    export PATH="$PATH:$TMPDIR/xcode"
    ./configure --prefix=/usr/local${lief}
    make -j8
    make DESTDIR="$out" PREFIX=/usr/local install
    mv "$out/usr/local"/* "$out/"
    rm -r "$out/usr"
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

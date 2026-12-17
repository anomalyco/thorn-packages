const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`quick-lint-js is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })
const libc = thorn.import("libc", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "quick-lint-js",
  version,
  source: {
    url: `https://codeload.github.com/quick-lint/quick-lint-js/tar.gz/refs/tags/${version}`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [cmake, ninja, coreutils] : [gcc, cmake, ninja, coreutils, patchelf],
  script: mac ? `
    CC=cc CXX=c++ cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_POLICY_VERSION_MINIMUM=3.5 \
      -DBUILD_TESTING=OFF -DQUICK_LINT_JS_ENABLE_BENCHMARKS=OFF -DQUICK_LINT_JS_ENABLE_VSCODE=OFF
    cmake --build build --target quick-lint-js -j6
    install -Dm755 build/quick-lint-js "$out/bin/quick-lint-js"
    mkdir -p "$out/share/licenses/quick-lint-js"
    cp COPYING "$out/share/licenses/quick-lint-js/"
  ` : `
    CC=gcc CXX=g++ cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_POLICY_VERSION_MINIMUM=3.5 \
      -DBUILD_TESTING=OFF -DQUICK_LINT_JS_ENABLE_BENCHMARKS=OFF -DQUICK_LINT_JS_ENABLE_VSCODE=OFF
    cmake --build build --target quick-lint-js -j6
    install -Dm755 build/quick-lint-js "$out/bin/quick-lint-js"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{stdc++,gcc_s}.so.* "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/quick-lint-js"
    mkdir -p "$out/share/licenses/quick-lint-js"
    cp COPYING "$out/share/licenses/quick-lint-js/"
  `,
})

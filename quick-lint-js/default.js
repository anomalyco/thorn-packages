if (thorn.platform !== "linux-amd64") throw new Error(`quick-lint-js is only available for linux-amd64, not ${thorn.platform}`)
const gcc = thorn.import("gcc")
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const libc = thorn.import("libc")

const version = thorn.version

export default thorn.build({
  name: "quick-lint-js",
  version,
  source: {
    url: `https://codeload.github.com/quick-lint/quick-lint-js/tar.gz/refs/tags/${version}`,
  },
  requires: [libc],
  tools: [gcc, cmake, ninja, coreutils, patchelf],
  script: `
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

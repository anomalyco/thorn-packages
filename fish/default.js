// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`fish builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version
const source = { url: `https://codeload.github.com/fish-shell/fish-shell/tar.gz/refs/tags/${version}` }

// Fetch dependencies: the only step with network access. fish's Cargo.lock
// pins git dependencies, so keep cargo vendor's source replacement config,
// with the vendor directory rewritten to a placeholder.
const deps = thorn.build({
  name: "fish-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `
    cargo vendor --locked "$out/vendor" | sed 's|^directory = ".*"$|directory = "@VENDOR@"|' > "$out/config.toml"
  `,
})

export default thorn.build({
  name: "fish",
  version,
  source,
  tools: mac ? [rust, cmake, ninja] : [rust, gcc, coreutils, cmake, ninja],
  env: { DEPS: deps.path(), FISH_BUILD_VERSION: version },
  script: `
    mkdir -p .cargo
    sed "s|@VENDOR@|$DEPS/vendor|" "$DEPS/config.toml" >> .cargo/config.toml
    mkdir -p build/cargo/fish-docs/man/man1 build/user_doc/man/man1
    # CMake 4.5 rejects install(SCRIPT CODE ...), which fish uses to create install directories.
    sed -i 's/install(SCRIPT CODE/install(CODE/' cmake/Install.cmake
    CC=${mac ? "cc" : "gcc"} cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DWITH_DOCS=OFF -DBUILD_DOCS=OFF -DWITH_MESSAGE_LOCALIZATION=OFF -DWITH_GETTEXT=OFF -DFISH_USE_SYSTEM_PCRE2=OFF -DCARGO_FLAGS='--locked;--offline' -DCMAKE_INSTALL_PREFIX="$out"
    CARGO_BUILD_JOBS=6 cmake --build build -j6
    cmake --install build
    mkdir -p "$out/share/licenses/fish"
    cp COPYING "$out/share/licenses/fish/"
  `,
})

// darwin-arm64 is blocked until a darwin-arm64 Rust toolchain is available: the
// macOS build sandbox has no C compiler or linker, so the source build runs on
// linux-amd64 only for now.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`fd builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const make = thorn.import("make", { platform: "linux-amd64" })
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version
const source = { url: `https://codeload.github.com/sharkdp/fd/tar.gz/refs/tags/v${version}` }

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "fd-deps",
  version,
  source,
  tools: [rust],
  network: true,
  script: `
    cargo vendor --locked "$out/vendor" > "$out/config.raw"
    sed "s|$out/vendor|@VENDOR@|g" "$out/config.raw" > "$out/config.toml"
    rm "$out/config.raw"
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "fd",
  version,
  source,
  tools: mac ? [rust] : [rust, gcc, coreutils, make],
  env: { DEPS: deps.path() },
  script: `
    mkdir -p .cargo
    sed "s|@VENDOR@|$DEPS/vendor|g" "$DEPS/config.toml" > .cargo/config.toml
    cargo build --frozen --release -j6 --bin fd
    mkdir -p "$out/bin" "$out/share/licenses/fd"
    cp target/release/fd "$out/bin/fd"
    chmod 755 "$out/bin/fd"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/fd/"
  `,
})

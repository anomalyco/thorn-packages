const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`watchexec builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "watchexec",
  version,
  source: {
    url: `https://codeload.github.com/watchexec/watchexec/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin watchexec
    mkdir -p "$out/bin" "$out/share/licenses/watchexec"
    cp target/release/watchexec "$out/bin/watchexec"
    chmod 755 "$out/bin/watchexec"
    cp LICENSE "$out/share/licenses/watchexec/"
  `,
})

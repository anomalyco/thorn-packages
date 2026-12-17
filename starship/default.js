const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`starship builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "starship",
  version,
  source: {
    url: `https://codeload.github.com/starship/starship/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust] : [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin starship
    mkdir -p "$out/bin" "$out/share/licenses/starship"
    cp target/release/starship "$out/bin/starship"
    chmod 755 "$out/bin/starship"
    cp LICENSE "$out/share/licenses/starship/"
  `,
})

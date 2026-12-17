const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const version = thorn.version

const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`starship is not available for ${thorn.platform}`)

export default mac ? thorn.build({
  name: "starship",
  version,
  source: {
    url: `https://github.com/starship/starship/releases/download/v${version}/starship-aarch64-apple-darwin.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp starship "$out/bin/starship"
    chmod 755 "$out/bin/starship"
  `,
}) : thorn.build({
  name: "starship",
  version,
  source: {
    url: `https://codeload.github.com/starship/starship/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin starship
    install -Dm755 target/release/starship "$out/bin/starship"
    install -Dm644 LICENSE "$out/share/licenses/starship/LICENSE"
  `,
})

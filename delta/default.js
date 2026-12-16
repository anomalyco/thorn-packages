const binary = thorn.import("delta-bin")
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

export default thorn.platform === "darwin-arm64" ? binary : thorn.build({
  name: "delta",
  version: "0.23.0",
  source: {
    url: "https://codeload.github.com/dandavison/delta/tar.gz/refs/tags/0.23.0",
    sha256: "ee7923901d85343cd44133da35de30ec050fd5c67318c416f8173990535c54fb",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin delta
    install -Dm755 target/release/delta "$out/bin/delta"
  `,
})

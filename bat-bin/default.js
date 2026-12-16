const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported bat-bin platform")

export default thorn.build({
  name: "bat-bin",
  version: "0.27.0",
  source: mac ? {
    url: "https://github.com/sharkdp/bat/releases/download/v0.27.0/bat-v0.27.0-aarch64-apple-darwin.tar.gz",
    sha256: "3bd50d70e1a2c52c57b4ffaaee3113595ec970604bf1b4e2e0992e3e1752c23b",
  } : {
    url: "https://github.com/sharkdp/bat/releases/download/v0.27.0/bat-v0.27.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "350b244087c555d316f82c3c2ee45e3273b4dac2530890be892452eb8aa3d22c",
  },
  script: `
    mkdir -p "$out/bin"
    cp bat "$out/bin/bat"
    chmod 755 "$out/bin/bat"
    mkdir -p "$out/share/licenses/bat-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/bat-bin/"
  `,
})

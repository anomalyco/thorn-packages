const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported hyperfine-bin platform")

export default thorn.build({
  name: "hyperfine-bin",
  version: "2.0.0",
  source: mac ? {
    url: "https://github.com/sharkdp/hyperfine/releases/download/v2.0.0/hyperfine-v2.0.0-aarch64-apple-darwin.tar.gz",
    sha256: "590b839cfea386b384ce0b42d16daf2910277cf30950656194bb3a5f20dea81e",
  } : {
    url: "https://github.com/sharkdp/hyperfine/releases/download/v2.0.0/hyperfine-v2.0.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "38e59087bd65520930a13cf513d8a493b7043741e8ad62349a8a9929eb61bc5c",
  },
  script: `
    mkdir -p "$out/bin"
    cp hyperfine "$out/bin/hyperfine"
    chmod 755 "$out/bin/hyperfine"
    mkdir -p "$out/share/licenses/hyperfine-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/hyperfine-bin/"
  `,
})

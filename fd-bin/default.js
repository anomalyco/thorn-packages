const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported fd-bin platform")

export default thorn.build({
  name: "fd-bin",
  version: "10.5.2",
  source: mac ? {
    url: "https://github.com/sharkdp/fd/releases/download/v10.5.2/fd-v10.5.2-aarch64-apple-darwin.tar.gz",
    sha256: "81bf98a16d3d7230e4a9123fcede243d71ea31a577113476ed43f1cdf4773162",
  } : {
    url: "https://github.com/sharkdp/fd/releases/download/v10.5.2/fd-v10.5.2-x86_64-unknown-linux-musl.tar.gz",
    sha256: "7e2d07fa2b8807642aaec67b7e2972a9fbe4db26fcb340a7372392db42b26694",
  },
  script: `
    mkdir -p "$out/bin"
    cp fd "$out/bin/fd"
    chmod 755 "$out/bin/fd"
    mkdir -p "$out/share/licenses/fd-bin"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/fd-bin/"
  `,
})

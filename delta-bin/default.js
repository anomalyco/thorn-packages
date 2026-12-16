const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported delta-bin platform")

export default thorn.build({
  name: "delta-bin",
  version: "0.23.0",
  source: mac ? {
    url: "https://github.com/dandavison/delta/releases/download/0.23.0/delta-0.23.0-aarch64-apple-darwin.tar.gz",
    sha256: "59d7c09bf77d0e7c16de6a763401192a0fb21d72f76d037caa75493fbbfa751e",
  } : {
    url: "https://github.com/dandavison/delta/releases/download/0.23.0/delta-0.23.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "1472cad04c27ef25e986a04bdec77f8eb0c2ba3b1a8c9c0a5ac5440e2a10c17a",
  },
  script: `
    mkdir -p "$out/bin"
    cp delta "$out/bin/delta"
    chmod 755 "$out/bin/delta"
    mkdir -p "$out/share/licenses/delta-bin"
    cp LICENSE "$out/share/licenses/delta-bin/"
  `,
})

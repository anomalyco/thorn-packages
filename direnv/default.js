const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported direnv platform")

export default thorn.build({
  name: "direnv",
  version: "2.38.2",
  source: mac ? {
    url: "https://github.com/direnv/direnv/releases/download/v2.38.2/direnv.darwin-arm64",
    sha256: "30443c413e74614a53deb90234e9c97661b1041a0f4aca601ceb482a578ae8b6",
    file: "direnv",
  } : {
    url: "https://github.com/direnv/direnv/releases/download/v2.38.2/direnv.linux-amd64",
    sha256: "148820a187930d36ca6a204504e5cdb30d8396cd1a97e64c3b3f10d793c11247",
    file: "direnv",
  },
  script: `
    mkdir -p "$out/bin"
    cp direnv "$out/bin/direnv"
    chmod 755 "$out/bin/direnv"
  `,
})

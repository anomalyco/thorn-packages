const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported direnv platform")

export default thorn.build({
  name: "direnv",
  version,
  source: {
    url: `https://github.com/direnv/direnv/releases/download/v${version}/direnv.${mac ? "darwin-arm64" : "linux-amd64"}`,
    file: "direnv",
  },
  script: `
    mkdir -p "$out/bin"
    cp direnv "$out/bin/direnv"
    chmod 755 "$out/bin/direnv"
  `,
})

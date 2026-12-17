const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported Go platform")

export default thorn.build({
  name: "go-bin",
  version,
  source: {
    url: `https://dl.google.com/go/go${version}.${mac ? "darwin-arm64" : "linux-amd64"}.tar.gz`,
  },
  script: `
    mkdir -p "$out"
    cp -R bin lib pkg src VERSION go.env LICENSE "$out/"
  `,
})

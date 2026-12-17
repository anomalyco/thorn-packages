const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`direnv builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "direnv",
  version,
  source: {
    url: `https://codeload.github.com/direnv/direnv/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/direnv"
    go build -trimpath -buildvcs=false -o "$out/bin/direnv" .
    cp LICENSE "$out/share/licenses/direnv/"
  `,
})

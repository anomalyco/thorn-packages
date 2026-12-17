const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`scc builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "scc",
  version,
  source: {
    url: `https://codeload.github.com/boyter/scc/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin"
    go build -trimpath -buildvcs=false -o "$out/bin/scc" .
    mkdir -p "$out/share/licenses/scc"
    cp LICENSE "$out/share/licenses/scc/"
  `,
})

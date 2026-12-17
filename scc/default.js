if (thorn.platform !== "linux-amd64") throw new Error(`scc builds from source only on linux-amd64; use scc-bin on ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "scc",
  version,
  source: {
    url: `https://codeload.github.com/boyter/scc/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin"
    go build -trimpath -buildvcs=false -o "$out/bin/scc" .
    mkdir -p "$out/share/licenses/scc"
    cp LICENSE "$out/share/licenses/scc/"
  `,
})

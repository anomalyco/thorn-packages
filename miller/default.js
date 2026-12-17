if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`miller is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "miller",
  version,
  source: {
    url: `https://codeload.github.com/johnkerl/miller/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/miller"
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/mlr" ./cmd/mlr
    cp LICENSE.txt "$out/share/licenses/miller/"
  `,
})

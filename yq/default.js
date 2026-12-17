if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`yq is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "yq",
  version,
  source: {
    url: `https://codeload.github.com/mikefarah/yq/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/yq"
    go build -mod=mod -trimpath -buildvcs=false -o "$out/bin/yq" .
    cp LICENSE "$out/share/licenses/yq/"
  `,
})

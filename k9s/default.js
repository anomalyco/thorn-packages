if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`k9s is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "k9s",
  version,
  source: {
    url: `https://codeload.github.com/derailed/k9s/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/k9s"
    go build -mod=mod -trimpath -buildvcs=false -tags netgo -ldflags "-X github.com/derailed/k9s/cmd.version=v${version}" -o "$out/bin/k9s" .
    cp LICENSE "$out/share/licenses/k9s/"
  `,
})

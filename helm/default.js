if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`helm is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "helm",
  version,
  source: {
    url: `https://codeload.github.com/helm/helm/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/helm"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X helm.sh/helm/v4/internal/version.version=v${version}" -o "$out/bin/helm" ./cmd/helm
    cp LICENSE "$out/share/licenses/helm/"
  `,
})

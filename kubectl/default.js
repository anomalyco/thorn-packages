if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`kubectl is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "kubectl",
  version,
  source: {
    url: `https://codeload.github.com/kubernetes/kubernetes/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/kubectl"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X k8s.io/component-base/version.gitVersion=v${version} -X k8s.io/client-go/pkg/version.gitVersion=v${version}" -o "$out/bin/kubectl" ./cmd/kubectl
    cp LICENSE "$out/share/licenses/kubectl/"
  `,
})

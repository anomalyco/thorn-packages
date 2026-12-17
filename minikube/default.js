const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`minikube is not available for ${thorn.platform}`)
const go = thorn.import("go")
const gcc = thorn.import("gcc")
const libc = thorn.import("libc")
const version = thorn.version
const tags = mac ? "" : "-tags libvirt_dlopen "
const cgo = mac ? "0" : "1"

export default thorn.build({
  name: "minikube",
  version,
  source: {
    url: `https://codeload.github.com/kubernetes/minikube/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [go] : [go, gcc],
  requires: mac ? [] : [libc],
  vendor: "go",
  env: { CGO_ENABLED: cgo, GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/minikube"
    go build -mod=mod -trimpath -buildvcs=false ${tags}-ldflags "-X k8s.io/minikube/pkg/version.version=v${version} -X k8s.io/minikube/pkg/version.isoVersion=v${version}" -o "$out/bin/minikube" ./cmd/minikube
    cp LICENSE "$out/share/licenses/minikube/"
  `,
})

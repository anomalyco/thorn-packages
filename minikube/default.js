if (thorn.platform !== "linux-amd64") throw new Error(`minikube builds from source only on linux-amd64, not ${thorn.platform}`)
const go = thorn.import("go")
const gcc = thorn.import("gcc")
const libc = thorn.import("libc")
const version = thorn.version

export default thorn.build({
  name: "minikube",
  version,
  source: {
    url: `https://codeload.github.com/kubernetes/minikube/tar.gz/refs/tags/v${version}`,
  },
  tools: [go, gcc],
  requires: [libc],
  vendor: "go",
  env: { CGO_ENABLED: "1", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/minikube"
    go build -mod=mod -trimpath -buildvcs=false -tags libvirt_dlopen -ldflags "-X k8s.io/minikube/pkg/version.version=v${version} -X k8s.io/minikube/pkg/version.isoVersion=v${version}" -o "$out/bin/minikube" ./cmd/minikube
    cp LICENSE "$out/share/licenses/minikube/"
  `,
})

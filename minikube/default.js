const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`minikube is not available for ${thorn.platform}`)
const go = thorn.import("go")
const gcc = thorn.import("gcc")
const libc = thorn.import("libc")
const version = thorn.version
const tags = mac ? "" : "-tags libvirt_dlopen "
const cgo = mac ? "0" : "1"
const source = {
  url: `https://codeload.github.com/kubernetes/minikube/tar.gz/refs/tags/v${version}`,
}

// Fetch Go modules with network access; the build step uses them offline.
const deps = thorn.build({
  name: "minikube-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOWORK: "off", GOMAXPROCS: "6" },
  script: `GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download`,
})

export default thorn.build({
  name: "minikube",
  version,
  source,
  tools: mac ? [go] : [go, gcc],
  requires: mac ? [] : [libc],
  env: { CGO_ENABLED: cgo, GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/minikube"
    GOMODCACHE="$DEPS" GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false ${tags}-ldflags "-X k8s.io/minikube/pkg/version.version=v${version} -X k8s.io/minikube/pkg/version.isoVersion=v${version}" -o "$out/bin/minikube" ./cmd/minikube
    cp LICENSE "$out/share/licenses/minikube/"
  `,
})

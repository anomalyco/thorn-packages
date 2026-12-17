if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`kubectl is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version
const source = {
  url: `https://codeload.github.com/kubernetes/kubernetes/tar.gz/refs/tags/v${version}`,
}

// Fetch Go modules with network access; the build step uses them offline.
const deps = thorn.build({
  name: "kubectl-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOWORK: "off", GOMAXPROCS: "6" },
  script: `GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download`,
})

export default thorn.build({
  name: "kubectl",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/kubectl"
    GOMODCACHE="$DEPS" GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -ldflags "-X k8s.io/component-base/version.gitVersion=v${version} -X k8s.io/client-go/pkg/version.gitVersion=v${version}" -o "$out/bin/kubectl" ./cmd/kubectl
    cp LICENSE "$out/share/licenses/kubectl/"
  `,
})

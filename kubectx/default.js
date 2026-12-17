if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`kubectx is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version
const source = {
  url: `https://codeload.github.com/ahmetb/kubectx/tar.gz/refs/tags/v${version}`,
}

// Fetch Go modules with network access; the build step uses them offline.
const deps = thorn.build({
  name: "kubectx-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOWORK: "off", GOMAXPROCS: "6" },
  script: `GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download`,
})

export default thorn.build({
  name: "kubectx",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/kubectx"
    GOMODCACHE="$DEPS" GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -o "$out/bin/kubectx" ./cmd/kubectx
    cp LICENSE "$out/share/licenses/kubectx/"
  `,
})

if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`micro is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version
const source = {
  url: `https://codeload.github.com/micro-editor/micro/tar.gz/refs/tags/v${version}`,
}

// Fetch Go modules with network access; the build step uses them offline.
const deps = thorn.build({
  name: "micro-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOTOOLCHAIN: "local", GOWORK: "off", GOMAXPROCS: "6" },
  script: `GOMODCACHE="$out" GOFLAGS=-modcacherw go mod download`,
})

export default thorn.build({
  name: "micro",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/micro"
    GOMODCACHE="$DEPS" GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local go build -trimpath -buildvcs=false -ldflags "-X github.com/zyedidia/micro/v2/internal/util.Version=${version}" -o "$out/bin/micro" ./cmd/micro
    cp LICENSE LICENSE-THIRD-PARTY "$out/share/licenses/micro/"
  `,
})

const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`etcd builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const source = {
  url: `https://codeload.github.com/etcd-io/etcd/tar.gz/refs/tags/v${version}`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "etcd-deps",
  version,
  source,
  tools: [go],
  network: true,
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out"
    export GOMODCACHE="$out" GOSUMDB=off GOTOOLCHAIN=local GOFLAGS=-modcacherw
    (cd server && go mod download)
    (cd etcdutl && go mod download)
    (cd etcdctl && go mod download)
    find "$out/cache/download" -name list -exec rm -f {} +
    find "$out/cache/download" -name '*.lock' -exec rm -f {} +
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "etcd",
  version,
  source,
  tools: [go],
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6", DEPS: deps.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/etcd"
    export GOMODCACHE="$DEPS" GOSUMDB=off GOFLAGS=-mod=mod GOPROXY=off GOTOOLCHAIN=local
    ldflags="-X go.etcd.io/etcd/api/v3/version.GitSHA=v${version}"
    (cd server && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcd" .)
    (cd etcdutl && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcdutl" .)
    (cd etcdctl && go build -trimpath -buildvcs=false -ldflags="$ldflags" -o "$out/bin/etcdctl" .)
    cp LICENSE "$out/share/licenses/etcd/"
  `,
})

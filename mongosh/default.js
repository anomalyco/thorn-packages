const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`mongosh is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const node = thorn.import("node")
const libc = thorn.import("libc", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const tools = mac ? [node] : [node, libc, cxxruntime, coreutils]
const version = thorn.version
const source = {
  url: `https://github.com/mongodb-js/mongosh/archive/refs/tags/v${version}.tar.gz`,
}

// Fetch dependencies: the only step with network access.
const deps = thorn.build({
  name: "mongosh-deps",
  version,
  source,
  tools,
  network: true,
  script: `
    npm ci --ignore-scripts --no-audit --no-fund
    mkdir -p "$out"
    cp -a node_modules "$out/"
    for dir in packages/*/node_modules; do
      [ -d "$dir" ] || continue
      mkdir -p "$out/\${dir%node_modules}"
      cp -a "$dir" "$out/$dir"
    done
    find "$out" -type d -name .cache -prune -exec rm -rf {} +
    find "$out" -type f -name .package-lock.json -exec rm -f {} +
  `,
})

// Compile offline from the fetched dependencies.
export default thorn.build({
  name: "mongosh",
  version,
  source,
  tools,
  env: { NODE: node.path("bin/node"), DEPS: deps.path(), VERSION: version },
  script: `
    cp -a "$DEPS/node_modules" .
    chmod -R u+w node_modules
    for dir in "$DEPS"/packages/*/node_modules; do
      [ -d "$dir" ] || continue
      rel="\${dir#$DEPS/}"
      mkdir -p "$(dirname "$rel")"
      cp -a "$dir" "$rel"
      chmod -R u+w "$rel"
    done
    export npm_config_offline=true npm_config_update_notifier=false
    npm run compile-cli
    node -e 'require("fs").writeFileSync(process.argv[1], JSON.stringify({ version: process.argv[2], distributionKind: "unpackaged", buildArch: process.arch, buildPlatform: process.platform, buildTarget: "unknown", buildTime: null, gitVersion: null }))' packages/cli-repl/lib/build-info.json "$VERSION"
    npm run webpack-build -w packages/cli-repl
    mkdir -p "$out/bin" "$out/lib/mongosh" "$out/share/licenses/mongosh"
    cp packages/cli-repl/dist/mongosh.js "$out/lib/mongosh/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$NODE" "$out/lib/mongosh/mongosh.js" > "$out/bin/mongosh"
    chmod 755 "$out/bin/mongosh"
    cp LICENSE THIRD_PARTY_NOTICES.md "$out/share/licenses/mongosh/"
  `,
})

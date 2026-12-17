const node = thorn.import("node")
const version = thorn.version
if (Number(version.split(".")[0]) >= 12) throw new Error(`pnpm ${version} is a native binary wrapper; no offline pnpm source build is available for 12 and newer`)

export default thorn.build({
  name: "pnpm",
  version,
  source: {
    url: `https://registry.npmjs.org/pnpm/-/pnpm-${version}.tgz`,
  },
  env: { node: node.path("bin") },
  script: `
    mkdir -p "$out/bin" "$out/lib/pnpm"
    cp -R . "$out/lib/pnpm/"
    if [ -f bin/pnpm.cjs ]; then
      main=bin/pnpm.cjs
      pnx=bin/pnpx.cjs
    else
      main=bin/pnpm.mjs
      pnx=bin/pnpx.mjs
    fi
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/pnpm/$main" > "$out/bin/pnpm"
    chmod 755 "$out/bin/pnpm"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/pnpm/$pnx" > "$out/bin/pnpx"
    chmod 755 "$out/bin/pnpx"
    if ls LICENSE* >/dev/null 2>&1; then
      mkdir -p "$out/share/licenses/pnpm"
      cp LICENSE* "$out/share/licenses/pnpm/"
    fi
  `,
})

const node = thorn.import("node")
const version = thorn.version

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
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/pnpm/bin/pnpm.cjs" > "$out/bin/pnpm"
    chmod 755 "$out/bin/pnpm"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/pnpm/bin/pnpx.cjs" > "$out/bin/pnpx"
    chmod 755 "$out/bin/pnpx"
  `,
})

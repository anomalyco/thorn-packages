const node = thorn.import("node")
const version = thorn.version

export default thorn.build({
  name: "npm",
  version,
  source: {
    url: `https://registry.npmjs.org/npm/-/npm-${version}.tgz`,
  },
  env: { node: node.path("bin") },
  script: `
    mkdir -p "$out/bin" "$out/lib/npm"
    cp -R . "$out/lib/npm/"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/npm/bin/npm-cli.js" > "$out/bin/npm"
    chmod 755 "$out/bin/npm"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/npm/bin/npx-cli.js" > "$out/bin/npx"
    chmod 755 "$out/bin/npx"
    mkdir -p "$out/share/licenses/npm"
    cp LICENSE* "$out/share/licenses/npm/"
  `,
})

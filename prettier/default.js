const node = thorn.import("node")
const version = thorn.version

export default thorn.build({
  name: "prettier",
  version,
  source: {
    url: `https://registry.npmjs.org/prettier/-/prettier-${version}.tgz`,
  },
  env: { node: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/prettier"
    cp -R . "$out/lib/prettier/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/prettier/bin/prettier.cjs" > "$out/bin/prettier"
    chmod 755 "$out/bin/prettier"
    mkdir -p "$out/share/licenses/prettier"
    cp LICENSE* "$out/share/licenses/prettier/"
  `,
})

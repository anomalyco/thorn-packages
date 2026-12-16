const node = thorn.import("node@24.24.0")

export default thorn.build({
  name: "typescript",
  version: "5.9.3",
  source: {
    url: "https://registry.npmjs.org/typescript/-/typescript-5.9.3.tgz",
    sha256: "10e108c9cf7d5f2879053dff18515fb405abf2ccef63eaaf017d9c571687a1d3",
  },
  env: { node: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/typescript"
    cp -R . "$out/lib/typescript/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/typescript/bin/tsc" > "$out/bin/tsc"
    chmod 755 "$out/bin/tsc"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/typescript/bin/tsserver" > "$out/bin/tsserver"
    chmod 755 "$out/bin/tsserver"
  `,
})

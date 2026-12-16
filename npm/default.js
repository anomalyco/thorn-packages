const node = thorn.import("node@24.24.0")

export default thorn.build({
  name: "npm",
  version: "12.2.3",
  source: {
    url: "https://registry.npmjs.org/npm/-/npm-12.2.3.tgz",
    sha256: "fa0711dd513fa1386bbad3962a292cb813461cb57dedf07d6eb7efe76dffe897",
  },
  env: { node: node.path("bin") },
  script: `
    mkdir -p "$out/bin" "$out/lib/npm"
    cp -R . "$out/lib/npm/"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/npm/bin/npm-cli.js" > "$out/bin/npm"
    chmod 755 "$out/bin/npm"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/npm/bin/npx-cli.js" > "$out/bin/npx"
    chmod 755 "$out/bin/npx"
  `,
})

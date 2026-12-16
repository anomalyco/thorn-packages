const node = thorn.import("node@24.24.0")

export default thorn.build({
  name: "pnpm",
  version: "10.28.0",
  source: {
    url: "https://registry.npmjs.org/pnpm/-/pnpm-10.28.0.tgz",
    sha256: "9b0b04e6e79945566917f8411bb6f65fd2f3e1590426904e8500e1acc4b33561",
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

const node = thorn.import("node")
const version = thorn.version
if (Number(version.split(".")[0]) >= 7) throw new Error(`typescript ${version} needs the native platform package @typescript/typescript-linux-x64; no offline source build is available`)

export default thorn.build({
  name: "typescript",
  version,
  source: {
    url: `https://registry.npmjs.org/typescript/-/typescript-${version}.tgz`,
  },
  env: { node: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/typescript"
    cp -R . "$out/lib/typescript/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/typescript/bin/tsc" > "$out/bin/tsc"
    chmod 755 "$out/bin/tsc"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/typescript/bin/tsserver" > "$out/bin/tsserver"
    chmod 755 "$out/bin/tsserver"
    mkdir -p "$out/share/licenses/typescript"
    cp LICENSE* "$out/share/licenses/typescript/"
  `,
})

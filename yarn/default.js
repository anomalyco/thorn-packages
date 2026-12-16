const node = thorn.import("node@24.24.0")

export default thorn.build({
  name: "yarn",
  version: "1.22.22",
  source: {
    url: "https://registry.npmjs.org/yarn/-/yarn-1.22.22.tgz",
    sha256: "c17d3797fb9a9115bf375e31bfd30058cac6bc9c3b8807a3d8cb2094794b51ca",
  },
  env: { node: node.path("bin") },
  script: `
    mkdir -p "$out/bin" "$out/lib/yarn"
    cp -R . "$out/lib/yarn/"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/yarn/bin/yarn.js" > "$out/bin/yarn"
    chmod 755 "$out/bin/yarn"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/yarn/bin/yarn.js" > "$out/bin/yarnpkg"
    chmod 755 "$out/bin/yarnpkg"
  `,
})

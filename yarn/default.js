const node = thorn.import("node")
const version = thorn.version

export default thorn.build({
  name: "yarn",
  version,
  source: {
    url: `https://registry.npmjs.org/yarn/-/yarn-${version}.tgz`,
  },
  env: { node: node.path("bin") },
  script: `
    mkdir -p "$out/bin" "$out/lib/yarn"
    cp -R . "$out/lib/yarn/"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/yarn/bin/yarn.js" > "$out/bin/yarn"
    chmod 755 "$out/bin/yarn"
    printf '#!/bin/sh\nexport PATH="%s/bin:%s:$PATH"\nexec "%s/node" "%s" "$@"\n' "$out" "$node" "$node" "$out/lib/yarn/bin/yarn.js" > "$out/bin/yarnpkg"
    chmod 755 "$out/bin/yarnpkg"
    mkdir -p "$out/share/licenses/yarn"
    cp LICENSE* "$out/share/licenses/yarn/"
  `,
})

const node = thorn.import("node@24.24.0")

export default thorn.build({
  name: "prettier",
  version: "3.7.4",
  source: {
    url: "https://registry.npmjs.org/prettier/-/prettier-3.7.4.tgz",
    sha256: "7e63a83230572391c5b1af4fcbac7273850c898652e680b6824b41e8f64aa4e6",
  },
  env: { node: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/prettier"
    cp -R . "$out/lib/prettier/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$node" "$out/lib/prettier/bin/prettier.cjs" > "$out/bin/prettier"
    chmod 755 "$out/bin/prettier"
  `,
})

const coreutils = thorn.import("coreutils-bin")
const node = thorn.import("node@22.13.0")

export default thorn.build({
  name: "prettier",
  version: "3.7.4",
  source: {
    url: "https://registry.npmjs.org/prettier/-/prettier-3.7.4.tgz",
    sha256: "7e63a83230572391c5b1af4fcbac7273850c898652e680b6824b41e8f64aa4e6",
  },
  tools: [coreutils],
  env: { NODE: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/prettier"
    cp -R . "$out/lib/prettier/"
    sed -i "1c#!$NODE" "$out/lib/prettier/bin/prettier.cjs"
    chmod 755 "$out/lib/prettier/bin/prettier.cjs"
    ln -s "../lib/prettier/bin/prettier.cjs" "$out/bin/prettier"
  `,
})

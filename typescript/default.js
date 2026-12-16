const coreutils = thorn.import("coreutils-bin")
const node = thorn.import("node@22.13.0")

export default thorn.build({
  name: "typescript",
  version: "5.9.3",
  source: {
    url: "https://registry.npmjs.org/typescript/-/typescript-5.9.3.tgz",
    sha256: "10e108c9cf7d5f2879053dff18515fb405abf2ccef63eaaf017d9c571687a1d3",
  },
  tools: [coreutils],
  env: { NODE: node.path("bin/node") },
  script: `
    mkdir -p "$out/bin" "$out/lib/typescript"
    cp -R . "$out/lib/typescript/"
    sed -i "1c#!$NODE" "$out/lib/typescript/bin/tsc"
    chmod 755 "$out/lib/typescript/bin/tsc"
    ln -s "../lib/typescript/bin/tsc" "$out/bin/tsc"
    sed -i "1c#!$NODE" "$out/lib/typescript/bin/tsserver"
    chmod 755 "$out/lib/typescript/bin/tsserver"
    ln -s "../lib/typescript/bin/tsserver" "$out/bin/tsserver"
  `,
})

if (thorn.platform !== "linux-amd64") throw new Error(`quick-lint-js is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "quick-lint-js",
  version: "3.2.0",
  source: {
    url: "https://registry.npmjs.org/quick-lint-js/-/quick-lint-js-3.2.0.tgz",
    sha256: "13e40a78fcd3cd25b663b8d8bc68a81c92eb82f55340da5da843e21f7bc2d9f3",
  },
  tools: [coreutils],
  script: `
    install -Dm755 linux-x64/bin/quick-lint-js "$out/bin/quick-lint-js"
  `,
})

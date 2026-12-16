if (thorn.platform !== "linux-amd64") throw new Error(`shfmt is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "shfmt",
  version: "3.15.0",
  source: {
    url: "https://github.com/mvdan/sh/releases/download/v3.15.0/shfmt_v3.15.0_linux_amd64",
    sha256: "f2492d84c0608cccadabf7b1f94f0b669352f17c5d19ecac5f1418b6835f5e41",
    file: "shfmt",
  },
  script: `
    mkdir -p "$out/bin"
    cp shfmt "$out/bin/shfmt"
    chmod 755 "$out/bin/shfmt"
  `,
})

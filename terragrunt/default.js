if (thorn.platform !== "linux-amd64") throw new Error(`terragrunt is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "terragrunt",
  version,
  source: {
    url: `https://github.com/gruntwork-io/terragrunt/releases/download/v${version}/terragrunt_linux_amd64`,
    file: "terragrunt",
  },
  tools: [coreutils],
  script: `
    install -Dm755 terragrunt "$out/bin/terragrunt"
  `,
})

if (thorn.platform !== "linux-amd64") throw new Error(`terragrunt is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "terragrunt",
  version: "1.2.4",
  source: {
    url: "https://github.com/gruntwork-io/terragrunt/releases/download/v1.2.4/terragrunt_linux_amd64",
    sha256: "333353b0cf5de257062f8794028f6dafe3c321782776b3ae8462954afa740bf7",
    file: "terragrunt",
  },
  tools: [coreutils],
  script: `
    install -Dm755 terragrunt "$out/bin/terragrunt"
  `,
})

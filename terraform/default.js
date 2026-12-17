if (thorn.platform !== "linux-amd64") throw new Error(`terraform is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "terraform",
  version,
  source: {
    url: `https://releases.hashicorp.com/terraform/${version}/terraform_${version}_linux_amd64.zip`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 terraform "$out/bin/terraform"
    mkdir -p "$out/share/licenses/terraform"
    cp LICENSE.txt "$out/share/licenses/terraform/"
  `,
})

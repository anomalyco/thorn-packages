if (thorn.platform !== "linux-amd64") throw new Error(`terraform is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "terraform",
  version: "1.17.3",
  source: {
    url: "https://releases.hashicorp.com/terraform/1.17.3/terraform_1.17.3_linux_amd64.zip",
    sha256: "c020da3e2b9e6ab1484119034bfe4233aa2b1669fc10e2455edded020ccd0510",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 terraform "$out/bin/terraform"
    mkdir -p "$out/share/licenses/terraform"
    cp LICENSE.txt "$out/share/licenses/terraform/"
  `,
})

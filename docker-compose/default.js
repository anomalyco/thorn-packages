if (thorn.platform !== "linux-amd64") throw new Error(`docker-compose is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "docker-compose",
  version: "5.8.1",
  source: {
    url: "https://github.com/docker/compose/releases/download/v5.8.1/docker-compose-linux-x86_64",
    sha256: "cf2713394ca63900da5d00e0be12045634cea93a504e1ab2f2ae24eed7f2d359",
    file: "docker-compose",
  },
  tools: [coreutils],
  script: `
    install -Dm755 docker-compose "$out/bin/docker-compose"
  `,
})

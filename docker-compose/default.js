if (thorn.platform !== "linux-amd64") throw new Error(`docker-compose is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "docker-compose",
  version,
  source: {
    url: `https://github.com/docker/compose/releases/download/v${version}/docker-compose-linux-x86_64`,
    checksums: `https://github.com/docker/compose/releases/download/v${version}/checksums.txt`,
    file: "docker-compose",
  },
  tools: [coreutils],
  script: `
    install -Dm755 docker-compose "$out/bin/docker-compose"
  `,
})

if (thorn.platform !== "linux-amd64") throw new Error(`docker is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "docker",
  version,
  source: {
    url: `https://download.docker.com/linux/static/stable/x86_64/docker-${version}.tgz`,
  },
  tools: [coreutils],
  script: `
    install -Dm755 docker "$out/bin/docker"
  `,
})

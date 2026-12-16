if (thorn.platform !== "linux-amd64") throw new Error(`docker is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "docker",
  version: "29.10.2",
  source: {
    url: "https://download.docker.com/linux/static/stable/x86_64/docker-29.10.2.tgz",
    sha256: "6813af07af22b513006ef8c5a06ce9de8e19342274fdd300999ebd11ef5501d9",
  },
  tools: [coreutils],
  script: `
    install -Dm755 docker "$out/bin/docker"
  `,
})

if (thorn.platform !== "linux-amd64") throw new Error(`task is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "task",
  version: "3.55.0",
  source: {
    url: "https://github.com/go-task/task/releases/download/v3.55.0/task_linux_amd64.tar.gz",
    sha256: "82ed42072d958476ee5da1619366bcc6bff06cc567eb1403e83be3b03a21dd03",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp task "$out/bin/task"
    chmod 755 "$out/bin/task"
    mkdir -p "$out/share/licenses/task"
    cp LICENSE "$out/share/licenses/task/"
  `,
})

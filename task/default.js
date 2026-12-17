if (thorn.platform !== "linux-amd64") throw new Error(`task is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "task",
  version,
  source: {
    url: `https://github.com/go-task/task/releases/download/v${version}/task_linux_amd64.tar.gz`,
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

if (thorn.platform !== "linux-amd64") throw new Error(`caddy is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "caddy",
  version,
  source: {
    url: `https://github.com/caddyserver/caddy/releases/download/v${version}/caddy_${version}_linux_amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 caddy "$out/bin/"
    mkdir -p "$out/share/licenses/caddy"
    cp LICENSE "$out/share/licenses/caddy/"
  `,
})

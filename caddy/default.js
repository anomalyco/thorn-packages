if (thorn.platform !== "linux-amd64") throw new Error(`caddy is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "caddy",
  version: "2.11.9",
  source: {
    url: "https://github.com/caddyserver/caddy/releases/download/v2.11.9/caddy_2.11.9_linux_amd64.tar.gz",
    sha256: "5b8cb7faf8726a2028ad96a66e54e6e81e8f361bc6175e5d22bbd997cc5177fb",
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

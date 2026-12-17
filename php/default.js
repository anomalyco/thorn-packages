if (thorn.platform !== "linux-amd64") throw new Error(`php is only available for linux-amd64, not ${thorn.platform}`)

const version = thorn.version

export default thorn.build({
  name: "php",
  version,
  source: {
    url: `https://dl.static-php.dev/static-php-cli/bulk/php-${version}-cli-linux-x86_64.tar.gz`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp php "$out/bin/"
    chmod +x "$out/bin/php"
  `,
})

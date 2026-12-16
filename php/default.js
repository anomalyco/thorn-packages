if (thorn.platform !== "linux-amd64") throw new Error(`php is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "php",
  version: "8.5.8",
  source: {
    url: "https://dl.static-php.dev/static-php-cli/bulk/php-8.5.8-cli-linux-x86_64.tar.gz",
    sha256: "bfaa12e0f6f5788259bc20d0d3f08e1e851bce7f05d43e38fb77041e12a32663",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp php "$out/bin/"
    chmod +x "$out/bin/php"
  `,
})

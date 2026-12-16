if (thorn.platform !== "linux-amd64") throw new Error(`ninja is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "ninja",
  version: "1.13.2",
  source: {
    url: "https://github.com/ninja-build/ninja/releases/download/v1.13.2/ninja-linux.zip",
    sha256: "5749cbc4e668273514150a80e387a957f933c6ed3f5f11e03fb30955e2bbead6",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp ninja "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})

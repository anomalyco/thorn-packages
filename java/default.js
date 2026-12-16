if (thorn.platform !== "linux-amd64") throw new Error(`java is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "java",
  version: "21.0.13.1",
  source: {
    url: "https://github.com/adoptium/temurin21-binaries/releases/download/jdk-21.0.13.1%2B2/OpenJDK21U-jdk_x64_linux_hotspot_21.0.13.1_2.tar.gz",
    sha256: "bb8a93f9ae6e7a693b2b721e85dbeff26ae1a77447985a8d7afcdd9c7cf6222e",
  },
  script: `
    cp -R bin conf include jmods legal lib man release "$out/"
  `,
})

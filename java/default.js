if (thorn.platform !== "linux-amd64") throw new Error(`java is only available for linux-amd64, not ${thorn.platform}`)

const version = thorn.version
const parts = version.split(".")
const build = parts.pop()
while (parts.length > 1 && parts[parts.length - 1] === "0") parts.pop()
const release = parts.join(".")
const major = parts[0]
const dotted = release.split(".").join("_")

export default thorn.build({
  name: "java",
  version,
  source: {
    url: `https://github.com/adoptium/temurin${major}-binaries/releases/download/jdk-${release}%2B${build}/OpenJDK${major}U-jdk_x64_linux_hotspot_${dotted}_${build}.tar.gz`,
  },
  script: `
    cp -R bin conf include jmods legal lib man release "$out/"
  `,
})

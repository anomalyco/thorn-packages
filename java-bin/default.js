// Prebuilt Temurin OpenJDK. OpenJDK source build needs a boot JDK seed and additional autoconf, X11, freetype/fontconfig and cups build sysroots that Thorn does not provide yet.
if (thorn.platform !== "linux-amd64") throw new Error(`java-bin is only available for linux-amd64, not ${thorn.platform}`)

const version = thorn.version
const parts = version.split(".")
const build = parts.pop()
while (parts.length > 1 && parts[parts.length - 1] === "0") parts.pop()
const release = parts.join(".")
const major = parts[0]
const dotted = release

export default thorn.build({
  name: "java-bin",
  version,
  source: {
    url: `https://github.com/adoptium/temurin${major}-binaries/releases/download/jdk-${release}%2B${build}/OpenJDK${major}U-jdk_x64_linux_hotspot_${dotted}_${build}.tar.gz`,
  },
  script: `
    for dir in bin conf include legal lib man release; do cp -R "$dir" "$out/"; done
    if [ -d jmods ]; then cp -R jmods "$out/"; fi
  `,
})

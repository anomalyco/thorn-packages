// Prebuilt Temurin OpenJDK seed used to bootstrap the source-built java package.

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
  requires: [thorn.import("libc"), thorn.import("cxxruntime")],
  script: `
    for dir in bin conf include jmods legal lib man release; do
      if [ -d "$dir" ]; then cp -R "$dir" "$out/"; fi
    done
  `,
})

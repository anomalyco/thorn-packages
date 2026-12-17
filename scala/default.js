const java = thorn.import("java")
const version = thorn.version

export default thorn.build({
  name: "scala",
  version,
  source: {
    url: `https://github.com/scala/scala/releases/download/v${version}/scala-${version}.tgz`,
  },
  tools: [java],
  env: { jdk: java.path() },
  script: `
    cp -R bin lib "$out/"
    rm -f "$out/bin/"*.bat
    for command in "$out/bin/"*; do
      sed -i "1a export JAVA_HOME='$jdk'" "$command"
      chmod +x "$command"
    done
    mkdir -p "$out/share/licenses/scala"
    cp LICENSE NOTICE "$out/share/licenses/scala/"
  `,
})

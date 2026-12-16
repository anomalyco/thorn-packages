const java = thorn.import("java")

export default thorn.build({
  name: "scala",
  version: "2.13.18",
  source: {
    url: "https://github.com/scala/scala/releases/download/v2.13.18/scala-2.13.18.tgz",
    sha256: "1834d09fd5c78ec77e9a933ab76c724280a8ec9595a332a6112823787a9ac3e6",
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

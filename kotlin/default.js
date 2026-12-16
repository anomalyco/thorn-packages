const java = thorn.import("java")

export default thorn.build({
  name: "kotlin",
  version: "2.5.0",
  source: {
    url: "https://github.com/JetBrains/kotlin/releases/download/v2.5.0/kotlin-compiler-2.5.0.zip",
    sha256: "eed3e0c994d7588d27f74e80c5623a97118006d78ed2c5bb756af97903815a27",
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
    cp -R license "$out/"
  `,
})

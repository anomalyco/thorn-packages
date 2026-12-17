// Prebuilt Kotlin compiler distribution. Compiling the Kotlin compiler from source needs Gradle and the Maven Central dependency graph, which Thorn cannot vendor offline yet, plus a bootstrap Kotlin compiler.
const java = thorn.import("java-bin")
const version = thorn.version

export default thorn.build({
  name: "kotlin-bin",
  version,
  source: {
    url: `https://github.com/JetBrains/kotlin/releases/download/v${version}/kotlin-compiler-${version}.zip`,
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

// Linux-only: bootstraps with the Linux JDK seed and Linux C++ bootstrap tools.
if (thorn.platform !== "linux-amd64") throw new Error(`bazel is only available for linux-amd64, not ${thorn.platform}`)
// Bazel's bootstrap scripts pass -Xverify:none, which JDK 27 removed; JDK 21 is supported.
const java = thorn.import("java-bin@21")
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z")
const unzip = thorn.import("unzip")
const python = thorn.import("python")
const zip = thorn.import("zip")
const coreutils = thorn.import("coreutils-bin")
const perl = thorn.import("perl")

const version = thorn.version

export default thorn.build({
  name: "bazel",
  version,
  source: {
    url: `https://github.com/bazelbuild/bazel/releases/download/${version}/bazel-${version}-dist.zip`,
    strip: 0,
  },
  tools: [java, gxx, unzip, zip, coreutils, perl, python],
  env: { JAVA_HOME: java.path() },
  script: `
    mkdir -p bin
    printf '#!/bin/sh\ncommand -v "$@"\n' > bin/which
    chmod 755 bin/which
    for tool in unzip zip; do
      printf '#!/bin/sh\nexec %s "$@"\n' "$(command -v $tool)" > "bin/$tool"
      chmod 755 "bin/$tool"
    done
    export PATH="/build/bin:$PATH"
    export EXTRA_BAZEL_ARGS="--experimental_collect_system_network_usage=false --incompatible_strict_action_env=false"

    ./compile.sh
    mkdir -p "$out/bin" "$out/share/licenses/bazel"
    cp output/bazel "$out/bin/bazel"
    chmod 755 "$out/bin/bazel"
    cp LICENSE "$out/share/licenses/bazel/"
  `,
})

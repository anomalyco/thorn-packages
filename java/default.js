if (thorn.platform !== "linux-amd64") throw new Error(`java builds from source only on linux-amd64 with the linux boot JDK seed; use java-bin directly on ${thorn.platform}`)
// OpenJDK N bootstraps with JDK N-1; the seed version is derived from this package version.
const bootjdk = thorn.import("java-bin@{major-1}")
const gxx = thorn.import("gxx-bootstrap@20261215T082954Z")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const zip = thorn.import("zip")
const unzip = thorn.import("unzip")
const perl = thorn.import("perl")
const autoconf = thorn.import("autoconf")
const file = thorn.import("file")
const gzip = thorn.import("gzip")
const tar = thorn.import("tar")
const jdkDeps = thorn.import("jdk-deps-bootstrap@20261215T082954Z")

const version = thorn.version
const major = version.split(".")[0]

export default thorn.build({
  name: "java",
  version,
  source: {
    url: `https://github.com/openjdk/jdk${major}u/archive/refs/tags/jdk-${version}-ga.tar.gz`,
  },
  tools: [bootjdk, gxx, make, coreutils, zip, unzip, perl, autoconf, file, gzip, tar, jdkDeps],
  env: { bootjdk: bootjdk.path() },
  script: `
    mkdir -p localbin
    printf '#!/bin/sh\ncommand -v "$@"\n' > localbin/which
    chmod 755 localbin/which
    export PATH="$PWD/localbin:$PATH"

    bash configure --with-boot-jdk="$bootjdk" --with-conf-name=release --with-debug-level=release --with-native-debug-symbols=none --disable-warnings-as-errors --enable-headless-only --with-freetype=bundled --with-jobs=8 --with-build-user=thorn --prefix="$out"
    sed -i 's|^BUILD_LOG_PIPE :=.*|BUILD_LOG_PIPE :=|' make/InitSupport.gmk
    make images CONF=release
    image="$(find build -type d -path '*/images/jdk' | head -1)"
    mkdir -p "$out"
    cp -a "$image"/. "$out/"
    mkdir -p "$out/share/licenses/java"
    cp LICENSE "$out/share/licenses/java/"
  `,
})

if (thorn.platform !== "linux-amd64") throw new Error(`java builds from source only on linux-amd64 because the java-bin boot JDK seed is linux-amd64, not ${thorn.platform}`)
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

    bash configure --with-boot-jdk="$bootjdk" --with-conf-name=release --with-debug-level=release --with-native-debug-symbols=none --disable-warnings-as-errors --disable-javac-server --enable-headless-only --with-freetype=bundled --with-jobs=8 --with-build-user=thorn --prefix="$out"
    sed -i 's|BUILD_LOG_PIPE :=.*|BUILD_LOG_PIPE :=|' make/InitSupport.gmk
    sed -i 's|$(RM) $(strip $1).log && $(strip $2) > >($(TEE) -a $(strip $1).log) 2> >($(TEE) -a $(strip $1).log >&2)|$(strip $2)|' make/common/MakeBase.gmk
    sed -i 's|2> >($(GREP) -v .* >&2)|2> $@.err|' make/modules/java.base/gensrc/GensrcMisc.gmk
    set +e
    make images CONF=release > /build/make.log 2>&1
    status=$?
    if [ $status -ne 0 ]; then
      echo "java build failed with status $status" >&2
      grep -v setlocale /build/make.log | tail -150 >&2
      exit $status
    fi
    image="$(find build -type d -path '*/images/jdk' | head -1)"
    mkdir -p "$out"
    cp -a "$image"/. "$out/"
    mkdir -p "$out/share/licenses/java"
    cp LICENSE "$out/share/licenses/java/"
  `,
})

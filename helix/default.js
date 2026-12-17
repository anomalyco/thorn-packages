if (thorn.platform !== "linux-amd64") throw new Error(`helix builds from source only on linux-amd64; use helix-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "helix",
  version,
  source: {
    url: `https://github.com/helix-editor/helix/releases/download/${version}/helix-${version}-source.tar.xz`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    export HELIX_DISABLE_AUTO_GRAMMAR_BUILD=1
    cargo build --frozen --release -j6 --bin hx
    mkdir -p "$TMPDIR/gitbin"
    printf '#!/bin/sh\\nexit 0\\n' > "$TMPDIR/gitbin/git"
    chmod 755 "$TMPDIR/gitbin/git"
    PATH="$TMPDIR/gitbin:$PATH" HELIX_RUNTIME="$PWD/runtime" target/release/hx --grammar build
    install -Dm755 target/release/hx "$out/bin/hx"
    mkdir -p "$out/bin/runtime/grammars"
    cp -R runtime/queries runtime/themes runtime/tutor "$out/bin/runtime/"
    cp runtime/grammars/*.so "$out/bin/runtime/grammars/"
    mkdir -p "$out/share/licenses/helix"
    cp LICENSE "$out/share/licenses/helix/"
  `,
})

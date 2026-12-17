// Prebuilt pipx zipapp. Building pipx from source needs its Python dependencies from PyPI (argcomplete, filelock, packaging, platformdirs, userpath), and Thorn has no offline Python wheel vendor yet.
if (thorn.platform !== "linux-amd64") throw new Error(`pipx-bin is only available for linux-amd64, not ${thorn.platform}`)
const python = thorn.import("python")
const version = thorn.version

export default thorn.build({
  name: "pipx-bin",
  version,
  source: {
    url: `https://github.com/pypa/pipx/releases/download/${version}/pipx.pyz`,
    file: "pipx.pyz",
  },
  env: { python: python.path("bin/python3") },
  script: `
    mkdir -p "$out/bin" "$out/lib"
    cp pipx.pyz "$out/lib/"
    printf '#!/bin/sh\nexec "%s" "%s" "$@"\n' "$python" "$out/lib/pipx.pyz" > "$out/bin/pipx"
    chmod 755 "$out/bin/pipx"
  `,
})

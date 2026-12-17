if (thorn.platform !== "linux-amd64") throw new Error(`pipx is only available for linux-amd64 because it requires the registry python build, not ${thorn.platform}`)
// pipx is a pure Python package; its runtime dependencies are installed as source modules alongside it.
const python = thorn.import("python")
const argcomplete = thorn.import("argcomplete")
const filelock = thorn.import("filelock")
const packaging = thorn.import("packaging")
const platformdirs = thorn.import("platformdirs")
const userpath = thorn.import("userpath")

const version = thorn.version

export default thorn.build({
  name: "pipx",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/p/pipx/pipx-${version}.tar.gz`,
  },
  env: {
    python: python.path("bin/python3"),
    argcomplete: argcomplete.path("lib"),
    filelock: filelock.path("lib"),
    packaging: packaging.path("lib"),
    platformdirs: platformdirs.path("lib"),
    userpath: userpath.path("lib"),
  },
  script: `
    mkdir -p "$out/lib" "$out/bin" "$out/share/licenses/pipx"
    cp -R src/pipx "$out/lib/"
    printf '#!/bin/sh\nPYTHONPATH="%s:%s:%s:%s:%s:%s" exec "%s" -m pipx "$@"\n' "$out/lib" "$argcomplete" "$filelock" "$packaging" "$platformdirs" "$userpath" "$python" > "$out/bin/pipx"
    chmod 755 "$out/bin/pipx"
    cp LICENSE "$out/share/licenses/pipx/"
  `,
})

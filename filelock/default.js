const version = thorn.version

export default thorn.build({
  name: "filelock",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/f/filelock/filelock-${version}.tar.gz`,
  },
  script: `
    mkdir -p "$out/lib" "$out/share/licenses/filelock"
    cp -R src/filelock "$out/lib/"
    for license in LICENSE* COPYING*; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/filelock/"; fi
    done
  `,
})

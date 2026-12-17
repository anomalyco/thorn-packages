const version = thorn.version

export default thorn.build({
  name: "argcomplete",
  version,
  source: {
    url: `https://files.pythonhosted.org/packages/source/a/argcomplete/argcomplete-${version}.tar.gz`,
  },
  script: `
    mkdir -p "$out/lib" "$out/share/licenses/argcomplete"
    cp -R argcomplete "$out/lib/"
    for license in LICENSE* COPYING*; do
      if [ -f "$license" ]; then cp "$license" "$out/share/licenses/argcomplete/"; fi
    done
  `,
})

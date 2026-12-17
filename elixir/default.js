if (thorn.platform !== "linux-amd64") throw new Error(`elixir is only available for linux-amd64, not ${thorn.platform}`)
const erlang = thorn.import("erlang")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "elixir",
  version,
  source: {
    url: `https://github.com/elixir-lang/elixir/archive/refs/tags/v${version}.tar.gz`,
  },
  tools: [erlang, make, coreutils],
  script: `
    make -j4
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/elixir"
    cp LICENSE "$out/share/licenses/elixir/"
  `,
})

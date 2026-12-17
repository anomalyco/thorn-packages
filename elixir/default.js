// Linux-only: its build uses erlang, whose current source recipe is Linux-only.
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
  env: { erlbin: erlang.path("bin") },
  script: `
    make -j4
    make install PREFIX="$out"
    sed -i "s|^ERTS_BIN=$|ERTS_BIN='$erlbin/'|" "$out/lib/elixir/bin/elixir"
    OUT="$out" erl -noshell -eval 'filelib:fold_files(os:getenv("OUT"), ".*[.]beam$", true, fun(F, A) -> beam_lib:strip(F), A end, []), halt().'
    mkdir -p "$out/share/licenses/elixir"
    cp LICENSE "$out/share/licenses/elixir/"
  `,
})

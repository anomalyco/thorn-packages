const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const cmake = thorn.import("cmake")
const ninja = thorn.import("ninja")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const manifests = thorn.import("./deps.js")

const version = thorn.version
const manifest = manifests[version]
if (!manifest) throw new Error(`neovim ${version} has no dependency manifest; run ./registry index to refresh neovim/deps.js`)
for (const key of ["LIBUV", "LUAJIT", "UNIBILIUM", "LUV", "LUA_COMPAT53", "UTF8PROC", "TREESITTER", "TREESITTER_C", "TREESITTER_LUA", "TREESITTER_VIM", "TREESITTER_VIMDOC", "TREESITTER_QUERY", "TREESITTER_MARKDOWN"]) {
  if (!manifest[key]) throw new Error(`neovim ${version} dependency manifest is missing ${key}`)
}

const env = {}
const copyCommands = []
let index = 0
for (const [key, dep] of Object.entries(manifest)) {
  const name = `neovim-dep-${index}`
  const pkg = thorn.build({
    name,
    version,
    source: { url: dep.url, sha256: dep.sha256, file: dep.file },
    script: `mkdir -p "$out"\ncp "${dep.file}" "$out/"`,
  })
  env[`dep${index}`] = pkg.path()
  copyCommands.push(`mkdir -p ".deps/build/downloads/${dep.subdir}"\ncp "$dep${index}/${dep.file}" ".deps/build/downloads/${dep.subdir}/${dep.file}"`)
  index += 1
}

export default thorn.build({
  name: "neovim",
  version,
  source: {
    url: `https://codeload.github.com/neovim/neovim/tar.gz/refs/tags/v${version}`,
  },
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [cmake, ninja, make, coreutils] : [thorn.import("gcc"), cmake, ninja, make, coreutils],
  env,
  script: `
    ${copyCommands.join("\n    ")}
    cmake -S cmake.deps -B .deps -G Ninja -DCMAKE_BUILD_TYPE=Release
    cmake --build .deps
    DEPS_BUILD_DIR="$PWD/.deps" cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
    cmake --build build
    stage_install /usr/local cmake --install build --prefix /usr/local
    mkdir -p "$out/share/licenses/neovim"
    cp LICENSE.txt "$out/share/licenses/neovim/"
  `,
})

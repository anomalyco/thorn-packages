import { execFileSync } from "node:child_process"
import { writeFile } from "node:fs/promises"

// The offline dependency cache directories Neovim's cmake.deps expects.
const SUBDIRS = {
  LIBUV: "libuv",
  LUAJIT: "luajit",
  UNIBILIUM: "unibilium",
  LUV: "luv",
  LPEG: "lpeg",
  LUA_COMPAT53: "lua_compat53",
  UTF8PROC: "utf8proc",
  TREESITTER: "treesitter",
  TREESITTER_C: "treesitter_c",
  TREESITTER_DIFF: "treesitter_diff",
  TREESITTER_LUA: "treesitter_lua",
  TREESITTER_VIM: "treesitter_vim",
  TREESITTER_VIMDOC: "treesitter_vimdoc",
  TREESITTER_QUERY: "treesitter_query",
  TREESITTER_MARKDOWN: "treesitter_markdown",
}

export default async function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/neovim/neovim.git",
  ], { encoding: "utf8" })
  const versions = Array.from(refs.matchAll(/refs\/tags\/v(\d+\.\d+\.\d+)$/gm), m => m[1])
    .filter(v => v.localeCompare("0.12.0", "en", { numeric: true }) >= 0)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  const manifests = {}
  for (const version of [...versions].reverse()) {
    const response = await fetch(`https://raw.githubusercontent.com/neovim/neovim/v${version}/cmake.deps/deps.txt`)
    if (!response.ok) throw new Error(`neovim ${version} deps.txt: HTTP ${response.status}`)
    const text = await response.text()
    const urls = {}
    const hashes = {}
    for (const line of text.split("\n")) {
      const parts = line.trim().split(/\s+/)
      if (parts.length !== 2 || parts[0].startsWith("#")) continue
      const [key, value] = parts
      if (key.endsWith("_URL")) urls[key.slice(0, -4)] = value
      else if (key.endsWith("_SHA256")) hashes[key.slice(0, -7)] = value
    }
    const entries = {}
    for (const key of Object.keys(SUBDIRS)) {
      if (!urls[key] || !hashes[key]) continue
      const url = urls[key]
      entries[key] = {
        subdir: SUBDIRS[key],
        file: new URL(url).pathname.split("/").pop(),
        url,
        sha256: hashes[key],
      }
    }
    manifests[version] = entries
  }
  await writeFile(new URL("./deps.js", import.meta.url), `export default ${JSON.stringify(manifests, null, 2)}\n`)
  return { versions }
}

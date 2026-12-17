import { execFileSync } from "node:child_process"
export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/vim/vim.git",
  ], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 })
  const versions = Array.from(refs.matchAll(/refs\/tags\/v(\d+\.\d+\.\d+)$/gm), m => m[1])
  return { versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

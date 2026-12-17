import { execFileSync } from "node:child_process"
export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/sqlite/sqlite.git",
  ], { encoding: "utf8" })
  const versions = Array.from(refs.matchAll(/refs\/tags\/version-(\d+\.\d+\.\d+)$/gm), m => m[1])
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/quick-lint/quick-lint-js.git",
  ], { encoding: "utf8" })
  const versions = Array.from(refs.matchAll(/refs\/tags\/(\d+\.\d+\.\d+)$/gm), m => m[1])
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

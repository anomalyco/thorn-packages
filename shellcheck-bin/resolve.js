import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/koalaman/shellcheck.git",
  ], { encoding: "utf8" })
  const versions = Array.from(refs.matchAll(/refs\/tags\/v(\d+(?:\.\d+)+)$/gm), m => m[1])
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

import { execFileSync } from "node:child_process"
export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/PCRE2Project/pcre2.git",
  ], { encoding: "utf8" })
  const versions = Array.from(refs.matchAll(/refs\/tags\/pcre2-(\d+\.\d+(?:\.\d+)?)$/gm), m => m[1])
  return { versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

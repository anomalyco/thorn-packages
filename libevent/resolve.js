import { execFileSync } from "node:child_process"
export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/libevent/libevent.git",
  ], { encoding: "utf8" })
  const found = Array.from(refs.matchAll(/refs\/tags\/release-(\d+\.\d+\.\d+[a-z]*)-stable$/gm), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

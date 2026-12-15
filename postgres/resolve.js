import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/postgres/postgres.git", "REL_17_*",
  ], { encoding: "utf8" })
  return {
    versions: Array.from(refs.matchAll(/refs\/tags\/REL_17_(\d+)$/gm), m => `17.${m[1]}`),
  }
}

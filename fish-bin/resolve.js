import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/fish-shell/fish-shell.git",
  ], { encoding: "utf8" })
  const versions = []
  for (const match of refs.matchAll(/^[0-9a-f]+\trefs\/tags\/([0-9]+\.[0-9]+\.[0-9]+)$/gm)) {
    if (Number(match[1].split(".")[0]) >= 4) versions.push(match[1])
  }
  return {
    versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })),
  }
}

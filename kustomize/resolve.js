import { execFileSync } from "node:child_process"

export default function resolve() {
  const tags = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/kubernetes-sigs/kustomize.git",
  ], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  const versions = []
  for (const line of tags.split("\n")) {
    const ref = line.match(/\trefs\/tags\/(\S+)$/)
    if (!ref) continue
    const match = /^kustomize\/v(\d+\.\d+\.\d+)$/.exec(ref[1])
    if (match) versions.push(match[1])
  }
  return { versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

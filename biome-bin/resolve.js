import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--refs", "--tags", "https://github.com/biomejs/biome.git",
  ], { encoding: "utf8" })
  const versions = []
  for (const match of refs.matchAll(/^[0-9a-f]+\trefs\/tags\/(?:@biomejs\/biome@|cli\/v)([0-9]+\.[0-9]+\.[0-9]+)$/gm)) {
    versions.push(match[1])
  }
  return {
    versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })),
  }
}

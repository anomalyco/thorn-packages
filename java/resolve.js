import { execFileSync } from "node:child_process"

export default function resolve() {
  const versions = []
  for (const major of [17, 21, 25]) {
    const refs = execFileSync("git", [
      "ls-remote", "--tags", "--refs", `https://github.com/openjdk/jdk${major}u.git`,
    ], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
    for (const match of refs.matchAll(/refs\/tags\/jdk-([0-9][^\n\t]*)-ga\r?$/gm)) {
      const version = match[1]
      if (version === String(major) || version.startsWith(`${major}.`)) versions.push(version)
    }
  }
  const unique = [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions: unique }
}

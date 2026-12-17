import { execFileSync } from "node:child_process"

const sort = (a, b) => {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (y[i] ?? 0) - (x[i] ?? 0)
  }
  return 0
}

export default function resolve() {
  const refs = execFileSync("git", ["ls-remote", "--refs", "--tags", "https://github.com/docker/compose.git"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
  let versions = Array.from(refs.matchAll(/refs\/tags\/([^\s]+)$/gm), m => m[1])
    .map(tag => tag.match(/^v(\d+\.\d+\.\d+)$/)?.[1])
    .filter(Boolean)
  versions = versions.filter(v => Number(v.split(".")[0]) >= 2)
  versions.sort(sort)
  return { versions: [...new Set(versions)] }
}

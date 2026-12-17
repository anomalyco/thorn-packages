export default async function resolve() {
  const response = await fetch("https://ziglang.org/download/index.json")
  if (!response.ok) throw new Error(`zig releases: HTTP ${response.status}`)
  const index = await response.json()
  const versions = Object.keys(index).filter(v => v !== "master" && index[v]["x86_64-linux"])
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

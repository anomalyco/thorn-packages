export default async function resolve() {
  const response = await fetch("https://builds.hex.pm/builds/elixir/builds.txt")
  if (!response.ok) throw new Error(`Elixir releases: HTTP ${response.status}`)
  const builds = await response.text()
  const versions = Array.from(builds.matchAll(/^v(\d+\.\d+\.\d+)\s/gm), m => m[1])
    .filter((v, i, all) => all.indexOf(v) === i)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

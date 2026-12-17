export default async function resolve() {
  const response = await fetch("https://cache.ruby-lang.org/pub/ruby/index.txt")
  if (!response.ok) throw new Error(`Ruby releases: HTTP ${response.status}`)
  const index = await response.text()
  const versions = Array.from(index.matchAll(/https:\/\/cache\.ruby-lang\.org\/pub\/ruby\/3\.(?:[1-9]|\d+)\/ruby-(3\.\d+\.\d+)\.tar\.xz/gm), m => m[1])
    .filter((v, i, all) => all.indexOf(v) === i)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

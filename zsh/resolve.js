export default async function resolve() {
  const versions = new Set()
  for (const folder of ["", "old/"]) {
    const response = await fetch(`https://www.zsh.org/pub/${folder}`)
    if (!response.ok) throw new Error(`zsh releases: HTTP ${response.status}`)
    const html = await response.text()
    for (const match of html.matchAll(/href="zsh-(\d+(?:\.\d+)+)\.tar\.xz"/g)) versions.add(match[1])
  }
  return { versions: [...versions].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}

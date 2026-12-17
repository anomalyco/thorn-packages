export default async function resolve() {
  const versions = []
  const aliases = {}
  for (let page = 0; page < 100; page++) {
    const response = await fetch(`https://api.adoptium.net/v3/info/release_names?architecture=x64&image_type=jdk&os=linux&page=${page}&page_size=100&project=jdk&release_type=ga&sort_order=DESC&vendor=eclipse`)
    if (!response.ok && page > 0 && response.status === 404) break
    if (!response.ok) throw new Error(`Temurin releases: HTTP ${response.status}`)
    const { releases } = await response.json()
    if (!releases.length) break
    for (const name of releases) {
      const match = name.match(/^jdk-(\d+(?:\.\d+)*)\+(\d+)$/)
      if (!match) continue
      const releaseParts = match[1].split(".")
      while (releaseParts.length < 4) releaseParts.push("0")
      const version = `${releaseParts.join(".")}.${match[2]}`
      if (versions.includes(version)) continue
      versions.push(version)
      if (match[1].split(".").length >= 3 && !(match[1] in aliases)) aliases[match[1]] = version
    }
  }
  return { versions, aliases }
}

export default async function resolve() {
  const response = await fetch("https://pypi.org/pypi/argcomplete/json")
  if (!response.ok) throw new Error(`argcomplete releases: HTTP ${response.status}`)
  const data = await response.json()
  const versions = Object.keys(data.releases)
    .filter(version => /^\d+(?:\.\d+)+$/.test(version) && (data.releases[version] ?? []).some(file => file.filename.endsWith(".tar.gz")))
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  const aliases = {}
  if (data.info?.version && versions.includes(data.info.version)) aliases.latest = data.info.version
  return { versions, aliases }
}

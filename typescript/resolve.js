export default async function resolve() {
  const response = await fetch("https://registry.npmjs.org/typescript", {
    headers: { accept: "application/vnd.npm.install-v1+json" },
  })
  if (!response.ok) throw new Error(`typescript releases: HTTP ${response.status}`)
  const metadata = await response.json()
  // TypeScript 7 packages a native platform binary in an optional dependency.
  const versions = Object.keys(metadata.versions)
    .filter(version => /^\d+\.\d+\.\d+$/.test(version) && Number(version.split(".")[0]) < 7)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  const aliases = {}
  const latest = metadata["dist-tags"]?.latest
  if (latest && versions.includes(latest)) aliases.latest = latest
  return { versions, aliases }
}

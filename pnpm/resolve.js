export default async function resolve() {
  const response = await fetch("https://registry.npmjs.org/pnpm", {
    headers: { accept: "application/vnd.npm.install-v1+json" },
  })
  if (!response.ok) throw new Error(`pnpm releases: HTTP ${response.status}`)
  const metadata = await response.json()
  // pnpm 12 and newer npm packages only wrap a native binary download.
  const versions = Object.keys(metadata.versions)
    .filter(version => /^\d+\.\d+\.\d+$/.test(version) && Number(version.split(".")[0]) < 12)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  const aliases = {}
  const latest = metadata["dist-tags"]?.latest
  if (latest && versions.includes(latest)) aliases.latest = latest
  return { versions, aliases }
}

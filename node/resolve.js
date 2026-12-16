export default async function resolve() {
  const response = await fetch("https://nodejs.org/dist/index.json")
  if (!response.ok) throw new Error(`Node releases: HTTP ${response.status}`)
  const releases = (await response.json()).filter(r =>
    /^v(1[2-9]|[2-9]\d)\.\d+\.\d+$/.test(r.version) && r.files.includes("linux-x64"))
  const versions = releases.map(r => r.version.slice(1))
  const aliases = {}
  const lts = releases.find(r => r.lts)
  if (lts) aliases.lts = lts.version.slice(1)
  return { versions, aliases }
}

import { readdir, rmdir, mkdir, writeFile, rename } from "node:fs/promises"

const dir = `.index.tmp-${process.pid}`
await mkdir(dir)
for (const folder of await readdir(".", {withFileTypes:true})) {
  if (!folder.isDirectory() || folder.name.startsWith(".")) continue
  const name = folder.name
  if (!(await readdir(name)).includes("resolve.js")) continue
  const {default: resolve} = await import(`./${name}/resolve.js`)
  const result = await resolve()
  const valid = s => typeof s === "string" && /^[A-Za-z0-9][A-Za-z0-9._+-]*$/.test(s)
  const seen = new Set()
  for (const item of result.versions) {
    const version = typeof item === "string" ? item : item.version
    if (!valid(version) || seen.has(version)) throw new Error(`invalid or duplicate ${name}@${version}`)
    seen.add(version)
  }
  if (!seen.size) throw new Error(`empty index for ${name}`)
  for (const [alias, version] of Object.entries(result.aliases ?? {})) {
    if (!valid(alias) || seen.has(alias) || !seen.has(version)) throw new Error(`invalid ${name} alias ${alias}`)
  }
  console.log(`${name}: ${seen.size} releases`)
  await writeFile(`${dir}/${name}.json`, JSON.stringify(result) + "\n")
}
await mkdir(".index", {recursive:true})
for (const file of await readdir(dir)) await rename(`${dir}/${file}`, `.index/${file}`)
await rmdir(dir)

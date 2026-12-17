import assert from "node:assert/strict"
import test from "node:test"
test("index only releases with a pinned source checksum", async () => {
  for (const name of ["python"]) {
    const { default: resolve } = await import(`./${name}/resolve.js`)
    const { default: checksums } = await import(`./${name}/checksums.js`)
    assert.deepEqual(await resolve(), { versions: Object.keys(checksums) })
  }
})

test("discover ripgrep releases from crates.io", async t => {
  const { default: resolve } = await import("./ripgrep/resolve.js")
  t.mock.method(globalThis, "fetch", async () => Response.json({
    versions: [
      { num: "16.0.0", yanked: false },
      { num: "15.2.1", yanked: true },
      { num: "15.2.0", yanked: false },
      { num: "15.0.0-rc.1", yanked: false },
    ],
  }))
  assert.deepEqual(await resolve(), { versions: ["16.0.0", "15.2.0"] })
})

test("discover new Node majors without changing recipes or moving LTS", async t => {
  const { default: node } = await import("./node/resolve.js")
  const files = ["linux-x64"]
  t.mock.method(globalThis, "fetch", async () => Response.json([
    { version: "v28.0.0-rc.1", files },
    { version: "v27.1.0", files },
    { version: "v26.2.0", files: ["osx-x64-tar"], lts: "Example" },
    { version: "v26.1.0", files, lts: "Example" },
    { version: "v25.9.0", files },
    { version: "v11.15.0", files },
  ]))
  assert.deepEqual(await node(), { versions: ["27.1.0", "26.1.0", "25.9.0"], aliases: { lts: "26.1.0" } })
})

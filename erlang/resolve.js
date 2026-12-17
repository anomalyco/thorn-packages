import { execFileSync } from "node:child_process"

export default function resolve() {
  const refs = execFileSync("git", [
    "ls-remote", "--tags", "--refs", "https://github.com/erlang/otp.git",
  ], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  const versions = Array.from(refs.matchAll(/refs\/tags\/OTP-(\d+(?:\.\d+)+)$/gm), m => m[1])
    .filter(v => Number(v.split(".")[0]) >= 25)
    .filter((v, i, all) => all.indexOf(v) === i)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}

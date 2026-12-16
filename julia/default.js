if (thorn.platform !== "linux-amd64") throw new Error(`julia is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "julia",
  version: "1.13.5",
  source: {
    url: "https://julialang-s3.julialang.org/bin/linux/x64/1.13/julia-1.13.5-linux-x86_64.tar.gz",
    sha256: "3e43b510e4174d2cf711d181eeb6980f87116224eac9d8c9a0ec21d6ec8acad1",
  },
  script: `
    cp -R bin etc include lib libexec share LICENSE.md "$out/"
  `,
})

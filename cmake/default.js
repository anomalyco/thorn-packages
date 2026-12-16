if (thorn.platform !== "linux-amd64") throw new Error(`cmake is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "cmake",
  version: "4.2.3",
  source: {
    url: "https://github.com/Kitware/CMake/releases/download/v4.2.3/cmake-4.2.3-linux-x86_64.tar.gz",
    sha256: "5bb505d5e0cca0480a330f7f27ccf52c2b8b5214c5bba97df08899f5ef650c23",
  },
  script: `
    cp -R bin share "$out/"
    rm -f "$out/bin/cmake-gui"
  `,
})

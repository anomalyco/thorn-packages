if (thorn.platform !== "linux-amd64") throw new Error(`elixir is only available for linux-amd64, not ${thorn.platform}`)
const otp = thorn.build({
  name: "erlang-otp",
  version: "28.5.0.9",
  source: {
    url: "https://builds.hex.pm/builds/otp/amd64/ubuntu-22.04/OTP-28.5.0.9.tar.gz",
    sha256: "39aadbdd264e1663f6883fa80489ca6fda829fa3d03ef7bf3e2b77a7b8d390a0",
  },
  script: `
    cp -R erts-* lib releases "$out/"
    mkdir -p "$out/bin"
    cd "$out"
    sed "s;%FINAL_ROOTDIR%;$out;" erts-*/bin/erl.src > bin/erl
    chmod +x bin/erl
    cp erts-*/bin/{erlc,erl_call,escript,run_erl,to_erl} bin/
    ln -s ../erts-16.4.0.8/bin/epmd bin/epmd
    cp releases/28/*.boot bin/
    cp bin/start_clean.boot bin/start.boot
    cp releases/28/start_clean.script bin/start.script
    echo '16.4.0.8 28' > releases/start_erl.data
    sed 's;%ERL_ROOT%/;;' releases/RELEASES.src > releases/RELEASES
  `,
})

export default thorn.build({
  name: "elixir",
  version: "1.20.5",
  source: {
    url: "https://builds.hex.pm/builds/elixir/v1.20.5-otp-28.zip",
    sha256: "47720f3b11a66bbebeeabb4af045c35084b3f9544bb82d9e67d78d3f77e45c09",
    strip: 0,
  },
  env: { erlbin: otp.path("bin") },
  script: `
    cp -R bin lib "$out/"
    rm -f "$out/bin/"*.bat "$out/bin/"*.ps1
    chmod +x "$out/bin/"*
    sed -i "s|^ERTS_BIN=$|ERTS_BIN='$erlbin/'|" "$out/bin/elixir"
    mkdir -p "$out/share/licenses/elixir"
    cp LICENSE "$out/share/licenses/elixir/"
  `,
})

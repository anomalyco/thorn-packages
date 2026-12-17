// Pinned prebuilt shell utilities and runtime libraries that bootstrap
// coreutils-bin. coreutils-bin itself is versioned from the Debian coreutils
// package, but building it needs grep/sed/findutils/gawk/diffutils and shared
// libraries that are themselves built using coreutils-bin.
const libc = thorn.import("libc")
if (thorn.platform !== "linux-amd64") throw new Error(`coreutils-bin-bootstrap: these Linux x86-64 archives don't run on ${thorn.platform}`)
export default thorn.unpack({
  name: "coreutils-bin-bootstrap",
  version: "1",
  requires: [libc],
  sysroot: true,
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/a/acl/libacl1_2.3.1-3_amd64.deb", sha256: "8be9df5795114bfe90e2be3d208ef47a5edd3fc7b3e20d387a597486d444e5e2", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/a/attr/libattr1_2.5.1-4_amd64.deb", sha256: "c4945123d66d0503ba42e2fc0585abc76d0838978c6d277b9cc37a4da25d1a34", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libs/libselinux/libselinux1_3.4-1+b6_amd64.deb", sha256: "2b07f5287b9105f40158b56e4d70cc1652dac56a408f3507b4ab3d061eed425f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/p/pcre2/libpcre2-8-0_10.42-1_amd64.deb", sha256: "030db54f4d76cdfe2bf0e8eb5f9efea0233ab3c7aa942d672c7b63b52dbaf935", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libc/libcap2/libcap2_2.66-4+deb12u3+b1_amd64.deb", sha256: "8d684c673e7483802a5c447834b0df6fce006eb3a7109e1be412f5ad425bb24f", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/s/sed/sed_4.9-1+deb12u1_amd64.deb", sha256: "fd557efeee8aae4619c2cb7f68aadccb804322ad4a99ab048aaae5901d253885", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/grep/grep_3.8-5_amd64.deb", sha256: "3264acea728df3c48a54f20e9291b965130e306b9d00adac76647049da7196df", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/d/diffutils/diffutils_3.8-4_amd64.deb", sha256: "8bdfedc14c1035e3750e9f055ac9c1ecd9b5d05d9e6dc6466c4e9237eef407dd", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/f/findutils/findutils_4.9.0-4_amd64.deb", sha256: "5dd86bd0af4aa73f067dfd6b8339dd868f2dd84056aa79db29d1206d4fbc5e04", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gawk/gawk_5.2.1-2_amd64.deb", sha256: "9cd63c1b35ff082092c221a23dcb167f72c4d1c3de3a42e11f16181f42ab3b55", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libs/libsigsegv/libsigsegv2_2.14-1_amd64.deb", sha256: "92336a5c47989b82ba4c778adc0ea22fc84450773f2d8428fca4448b0789cfe6", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gdbm/libgdbm6_1.23-3_amd64.deb", sha256: "95fe4a1336532450e67bd067892f46eaa484139919ea8d067a9ffcbf5a4bf883", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/g/gdbm/libgdbm-compat4_1.23-3_amd64.deb", sha256: "4af36a590b68d415a78d9238b932b6a4579f515ec8a8016597498acff5b515a4", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/r/readline/libreadline8_8.2-1.3_amd64.deb", sha256: "e02ebbd3701cf468dbf98d6d917fbe0325e881f07fe8b316150c8d2a64486e66", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libtinfo6_6.4-4_amd64.deb", sha256: "072d908f38f51090ca28ca5afa3b46b2957dc61fe35094c0b851426859a49a51", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libncursesw6_6.4-4_amd64.deb", sha256: "98fa7a53dc565a38b65fb70422ad08001bf5361d8fbc74255280c329996a6bec", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/n/ncurses/libncurses6_6.4-4_amd64.deb", sha256: "72300f09f02669c06c99b641ea795d52300ec7eb65eaccddf7bc3b72934f0ef5", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bzip2/libbz2-1.0_1.0.8-5+b1_amd64.deb", sha256: "54149da3f44b22d523b26b692033b84503d822cc5122fed606ea69cc83ca5aeb", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/x/xz-utils/liblzma5_5.4.1-1+deb12u1_amd64.deb", sha256: "f96d8876b53ec89d76a992bc199679b818cf518225a768954d9451fb556a4eb7", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libc/libcap-ng/libcap-ng0_0.8.3-1+b3_amd64.deb", sha256: "b4b54769c77e4a71c8b33aee4d600ba28a9994a1c6f60d55d4ebe7fc44882e07", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libm/libmd/libmd0_1.0.4-2_amd64.deb", sha256: "03539fd30c509e27101d13a56e52eda9062bdf1aefe337c07ab56def25a13eab", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/libb/libbsd/libbsd0_0.11.7-2_amd64.deb", sha256: "bb31cc8b40f962a85b2cec970f7f79cc704a1ae4bad24257a822055404b2c60b", prefix: "deb" },
  ],
})

#!/usr/bin/env bash
# Installs Mulling into an empty project the way a user would, with one package manager, then imports
# every entry point from Node as ESM and as CommonJS. Each package manager lays out its dependencies
# differently: pnpm is strict about undeclared packages, and Yarn 4's Plug'n'Play has no node_modules at all.
#   bash scripts/smoke-install.sh <npm|pnpm|yarn1|yarn4> <spec>
# <spec> is a packed tarball's absolute path (`npm pack` after `npm run build`), or mulling@X.Y.Z after a release.
set -euo pipefail
pm="$1"
spec="$2"
case "$spec" in
  *.tgz) yarn_spec="mulling@file:$spec" ;; # Yarn needs file: in front of a tarball path
  *) yarn_spec="$spec" ;;
esac
peers=(react@18 react-dom@18 vue@3)
entries="'mulling', 'mulling/core', 'mulling/loaders', 'mulling/react', 'mulling/react/core', 'mulling/vue', 'mulling/vue/core'"

dir="$(mktemp -d)"
trap 'rm -rf "$dir"' EXIT
cd "$dir"
echo '{ "name": "mulling-smoke", "private": true, "type": "module" }' > package.json
run=()
case "$pm" in
  npm) npm install --no-audit --no-fund --loglevel=error "$spec" "${peers[@]}" ;;
  pnpm) pnpm add --reporter=silent "$spec" "${peers[@]}" ;;
  yarn1) npx --yes yarn@1 add --silent "$yarn_spec" "${peers[@]}" ;;
  yarn4)
    export YARN_ENABLE_IMMUTABLE_INSTALLS=false # Yarn 4 turns immutable installs on when it detects CI
    # Plug'n'Play: no node_modules at all. Yarn 4 also won't install a version less than a day old
    # (npmMinimalAgeGate), which would fail every check run right after a release, so Mulling is exempt.
    # Its dependencies still wait the day, as they do for users.
    printf 'nodeLinker: pnp\nnpmPreapprovedPackages:\n  - mulling\n' > .yarnrc.yml
    corepack use yarn@4 > /dev/null # records the version in package.json; Node 25+ ships no Corepack
    # Via Corepack, so a global Yarn 1 isn't used. Yarn prints its errors on stdout, so show them on failure.
    if ! out=$(corepack yarn add "$yarn_spec" "${peers[@]}"); then
      echo "$out"
      exit 1
    fi
    run=(corepack yarn) # PnP resolves packages only inside `yarn node`
    ;;
  *)
    echo "unknown package manager: $pm (use npm, pnpm, yarn1 or yarn4)" >&2
    exit 2
    ;;
esac

cat > check.mjs << EOF
for (const entry of [$entries]) {
  const mod = await import(entry);
  if (Object.keys(mod).length === 0) throw new Error(entry + ' exports nothing');
}
EOF
cat > check.cjs << EOF
for (const entry of [$entries]) {
  if (Object.keys(require(entry)).length === 0) throw new Error(entry + ' exports nothing');
}
EOF
${run[@]+"${run[@]}"} node check.mjs
${run[@]+"${run[@]}"} node check.cjs
echo "✓ $pm on Node $(node --version): every entry point imports (ESM) and requires (CommonJS)"

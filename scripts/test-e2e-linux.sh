#!/usr/bin/env bash
# Runs the browser tests on Linux in Docker, exactly as CI runs them (CI calls
# this too): Playwright's image for its version, Node 24, MongoDB 9.0. Linux
# lays pages out differently from Windows, and layouts that passed on Windows
# have broken there. Called by scripts/test-e2e-linux.mjs (npm run
# test:e2e:linux), which makes the source tar.
#
#   bash scripts/test-e2e-linux.sh <source.tar> <results dir> [playwright args]
#
# Each run has its own copy of the source, network and MongoDB container, so
# two runs on one machine leave each other be (npm run test:e2e:both).
# E2E_WORKERS and E2E_BLOB pass through to Playwright (playwright.config.js);
# E2E_NPM_CACHE is a directory for npm's cache in place of a Docker volume (CI);
# E2E_PREBUILT_DIST unpacks a prebuilt dist/glazecalc/browser archive into the
# run's workspace, and E2E_BUILD passes through to scripts/e2e-build.mjs.
set -euo pipefail
TAR=$1
RESULTS=$2
shift 2
HERE=$(cd "$(dirname "$0")" && pwd)
CACHE=$HOME/.cache/glazecalc-e2e-linux
RUN=glazecalc-e2e-$$-$RANDOM
WORK=$CACHE/$RUN

# Playwright's own image for the version in package.json, with Node, built once
# for each version and each change to test-e2e-linux.Dockerfile. CI runs the
# tests in it too. The file is read whole before it is searched: grep stopping
# early would cut tar off mid-write, and pipefail would end the script.
PACKAGE=$(tar -xOf "$TAR" package.json)
PLAYWRIGHT=$(grep -o '"@playwright/test": *"[^"]*"' <<<"$PACKAGE" | grep -o '[0-9][0-9.]*')
DOCKERFILE=$(sha256sum "$HERE/test-e2e-linux.Dockerfile" | cut -c1-12)
IMAGE=glazecalc-e2e:playwright$PLAYWRIGHT-$DOCKERFILE
if ! docker image inspect "$IMAGE" >/dev/null 2>&1; then
  echo "Building $IMAGE, once for this Playwright..."
  docker build -q -t "$IMAGE" --build-arg PLAYWRIGHT="$PLAYWRIGHT" - \
    <"$HERE/test-e2e-linux.Dockerfile" >/dev/null
fi

# A clean copy of the source for this run. The containers leave root-owned
# files, so a container clears them at the end.
mkdir -p "$WORK"
tar -xf "$TAR" -C "$WORK"
# The libraries, git submodules, which git archive leaves out of the source tar (test-e2e-linux.mjs).
for SUBMODULE in "$(dirname "$TAR")"/submodule-*.tar; do
  if [ -e "$SUBMODULE" ]; then tar -xf "$SUBMODULE" -C "$WORK"; fi
done
# Prebuilt browser client archive (CI builds dist/glazecalc/browser once for non-prerender shards).
if [ -n "${E2E_PREBUILT_DIST:-}" ] && [ -f "$E2E_PREBUILT_DIST" ]; then
  zstd -dc "$E2E_PREBUILT_DIST" | tar -xf - -C "$WORK"
fi

# The containers go before their network, which Docker will not remove while
# one is still on it. It runs once, however the script ends: done, failed, or
# stopped (Ctrl-C, or CI cancelling the job), and then exits.
cleaned=
cleanup() {
  [ -n "$cleaned" ] && return
  cleaned=1
  docker rm -f "$RUN-tests" "$RUN-mongo" >/dev/null 2>&1 || true
  docker network rm "$RUN" >/dev/null 2>&1 || true
  docker run --rm -v "$CACHE":/cache "$IMAGE" rm -rf "/cache/$RUN" >/dev/null 2>&1 || true
}
trap cleanup EXIT
trap 'cleanup; exit 130' INT
trap 'cleanup; exit 143' TERM
docker network create "$RUN" >/dev/null
# GLIBC_TUNABLES: for Linux 6.19 through 7.0.13, as compose.yaml says. The
# image is compose.yaml's, by its digest (CI's services too): move them together.
docker run -d --name "$RUN-mongo" --network "$RUN" -e GLIBC_TUNABLES=glibc.pthread.rseq=1 \
  mongo:9.0@sha256:b0c835c26e5997413e985000f1013c275377cd9607761c1784d486f6dd620b7f >/dev/null

# The tests run in a container named for this run, so cleanup can stop it.
# --init gives it an init process that passes Ctrl-C (SIGINT) on to npm and
# Playwright, which otherwise, as process 1, would not stop for it; to all of
# them, not only the bash it starts (TINI_KILL_PROCESS_GROUP). docker run
# goes in the background and the script waits for it, because bash runs a trap
# only once the command in the foreground ends.
echo "Installing packages and running the browser tests on Linux..."
status=0
docker run --rm --init --name "$RUN-tests" --network "$RUN" -v "$WORK":/app -v "${E2E_NPM_CACHE:-glazecalc-npm-cache}":/root/.npm -w /app \
  -e TINI_KILL_PROCESS_GROUP=1 -e CI=true -e E2E_MONGO_URI="mongodb://$RUN-mongo/glazecalc_e2e" \
  -e E2E_WORKERS="${E2E_WORKERS:-}" -e E2E_BLOB="${E2E_BLOB:-}" -e E2E_BLOB_NAME="${E2E_BLOB_NAME:-}" \
  -e E2E_PRERENDER="${E2E_PRERENDER:-}" -e E2E_BUILD="${E2E_BUILD:-}" "$IMAGE" \
  bash -c 'npm ci --no-audit --no-fund --loglevel=error && exec npx playwright test "$@"' bash "$@" &
wait $! || status=$?

# What failed (screenshots, traces, page snapshots), to look at from the host,
# and a sharded run's blob report.
rm -rf "$RESULTS"
mkdir -p "$RESULTS"
if [ -d "$WORK/test-results" ]; then cp -r "$WORK/test-results/." "$RESULTS/"; fi
if [ -d "$WORK/blob-report" ]; then cp -r "$WORK/blob-report" "$RESULTS/blob-report"; fi
exit $status

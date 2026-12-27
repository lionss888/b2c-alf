#!/bin/sh
set -eu

KIT_ROOT=/b2c-kit
LOCKFILE="${KIT_ROOT}/package-lock.json"
NODE_MODULES="${KIT_ROOT}/node_modules"
STAMP="${NODE_MODULES}/.b2c-kit-lock-hash"
LOCK_DIR=/root/.npm/.b2c-kit-install.lock

hash_lockfile() {
  sha256sum "${LOCKFILE}" | awk '{ print $1 }'
}

release_lock() {
  rm -rf "${LOCK_DIR}"
}

mkdir -p "${NODE_MODULES}" /root/.npm

while ! mkdir "${LOCK_DIR}" 2>/dev/null; do
  sleep 1
done
trap release_lock EXIT

current_hash="$(hash_lockfile)"
stored_hash=""
if [ -f "${STAMP}" ]; then
  stored_hash="$(cat "${STAMP}")"
fi

if [ ! -x "${NODE_MODULES}/.bin/vite" ] || [ "${stored_hash}" != "${current_hash}" ]; then
  npm ci
  npx playwright install chromium webkit
  hash_lockfile > "${STAMP}"
fi

release_lock
trap - EXIT

exec "$@"

#!/usr/bin/env bash
set -euo pipefail
sdk=${1:?SDK destination required}
mode=${2:-build}
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
repo=https://dl.google.com/android/repository
download() {
  local archive=$1 sha=$2
  curl --fail --silent --show-error --location --retry 3 --max-time 90 "$repo/$archive" -o "$temp/$archive"
  printf '%s  %s\n' "$sha" "$temp/$archive" | sha256sum --check --status
}

if [[ $mode == build ]]; then
  download platform-35_r02.zip 0988cacad01b38a18a47bac14a0695f246bc76c1b06c0eeb8eb0dc825ab0c8e0
  mkdir -p "$sdk/platforms"
  unzip -q "$temp/platform-35_r02.zip" -d "$sdk/platforms"
elif [[ $mode != sign ]]; then
  exit 2
fi

download build-tools_r35_linux.zip bd3a4966912eb8b30ed0d00b0cda6b6543b949d5ffe00bea54c04c81e1561d88
mkdir -p "$sdk/build-tools"
unzip -q "$temp/build-tools_r35_linux.zip" -d "$temp/tools"
mv "$temp/tools/android-15" "$sdk/build-tools/35.0.0"

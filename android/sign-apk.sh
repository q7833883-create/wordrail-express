#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
sdk=${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK path}}
tools=${ANDROID_BUILD_TOOLS:-"$sdk/build-tools/35.0.0"}
signer="$tools/apksigner"
: "${WORDRAIL_KEYSTORE:?Set WORDRAIL_KEYSTORE to the release PKCS12 file}"
: "${WORDRAIL_KEYSTORE_PASSWORD:?Release signing password required}"
"$signer" sign --ks "$WORDRAIL_KEYSTORE" --ks-key-alias wordrail \
  --ks-pass env:WORDRAIL_KEYSTORE_PASSWORD \
  --out android-out/wordrail.apk android-out/wordrail-unsigned.apk
"$signer" verify --verbose --print-certs android-out/wordrail.apk
"$tools/zipalign" -c -p 4 android-out/wordrail.apk
(cd android-out && sha256sum wordrail.apk > wordrail.apk.sha256)

#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
sdk=${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK path}}
tools=${ANDROID_BUILD_TOOLS:-"$sdk/build-tools/35.0.0"}
jar="$sdk/platforms/android-35/android.jar"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mode=${1:-preview}
case $mode in
  release) app_id=me.kingwang.wordrail; label='单词快跑';;
  preview) app_id=me.kingwang.wordrail.preview; label='单词快跑（测试版）';;
  *) echo 'Usage: bash android/build-apk.sh [release|preview]' >&2; exit 2;;
esac
version=$(node -p 'require("./package.json").version')
code=${ANDROID_VERSION_CODE:-1}
[[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && $code =~ ^[1-9][0-9]{0,8}$ ]]
test -s dist/index.html
test -s dist/audio/us-v1/142.bin

mkdir -p "$work"/{assets/www,classes,dex,res/values} android-out
cp -R dist/. "$work/assets/www/"
cp -R android/res/. "$work/res/"
printf '<resources><string name="app_name">%s</string><string name="update_authority">%s.updates</string></resources>\n' "$label" "$app_id" > "$work/res/values/app.xml"
"$tools/aapt2" compile --dir "$work/res" -o "$work/res.zip"
"$tools/aapt2" link -I "$jar" --manifest android/AndroidManifest.xml "$work/res.zip" \
  -A "$work/assets" --rename-manifest-package "$app_id" --min-sdk-version 23 --target-sdk-version 35 \
  --version-name "$version" --version-code "$code" -0 mp3 -o "$work/linked.apk"
javac --release 8 -cp "$jar" -d "$work/classes" android/src/me/kingwang/wordrail/*.java
(cd "$work/classes" && jar cf "$work/classes.jar" .)
"$tools/d8" --lib "$jar" --min-api 23 --output "$work/dex" "$work/classes.jar"
(cd "$work/dex" && zip -q "$work/linked.apk" classes.dex)
"$tools/zipalign" -f -p 4 "$work/linked.apk" "$work/aligned.apk"

if [[ $mode == preview ]]; then
  keystore="$work/preview.p12"
  export WORDRAIL_PREVIEW_PASSWORD
  WORDRAIL_PREVIEW_PASSWORD=$(openssl rand -hex 24)
  keytool -genkeypair -alias preview -keystore "$keystore" -storetype PKCS12 \
    -storepass:env WORDRAIL_PREVIEW_PASSWORD -keyalg RSA -keysize 2048 -validity 30 \
    -dname 'CN=Wordrail Local Preview' >/dev/null
  "$tools/apksigner" sign --ks "$keystore" --ks-key-alias preview \
    --ks-pass env:WORDRAIL_PREVIEW_PASSWORD --out android-out/wordrail-preview.apk "$work/aligned.apk"
  "$tools/apksigner" verify --verbose android-out/wordrail-preview.apk
else
  cp "$work/aligned.apk" android-out/wordrail-unsigned.apk
fi

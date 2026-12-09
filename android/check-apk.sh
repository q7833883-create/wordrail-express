#!/usr/bin/env bash
set -euo pipefail
apk=${1:?APK path required}
app_id=${2:?Application ID required}
sdk=${ANDROID_SDK_ROOT:-${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK path}}
tools=${ANDROID_BUILD_TOOLS:-"$sdk/build-tools/35.0.0"}
name=$(node -p 'require("./package.json").version')
code=${ANDROID_VERSION_CODE:-1}
badging=$("$tools/aapt2" dump badging "$apk")
grep -F "package: name='$app_id' versionCode='$code' versionName='$name'" <<< "$badging"
grep -F "launchable-activity: name='me.kingwang.wordrail.MainActivity'" <<< "$badging"
permissions=$(sed -nE "s/^uses-permission[^:]*: name='([^']+)'.*/\1/p" <<< "$badging" | LC_ALL=C sort)
expected=$(printf '%s\n' android.permission.INTERNET android.permission.REQUEST_INSTALL_PACKAGES)
if [[ $permissions != "$expected" ]]; then
  printf 'Unexpected Android APK permissions:\n%s\n' "$permissions" >&2
  exit 1
fi
python3 - "$apk" <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_STORED
import sys

with ZipFile(sys.argv[1]) as apk:
    assert "classes.dex" in apk.namelist()
    root = Path("dist")
    expected = {f"assets/www/{path.relative_to(root)}": path for path in root.rglob("*") if path.is_file()}
    actual = {path for path in apk.namelist() if path.startswith("assets/www/") and not path.endswith("/")}
    assert set(expected) == actual, "Android and web game file lists differ"
    assert len(list(root.glob("assets/*.js"))) > 0
    assert len(list(root.glob("audio/us-v1/*.bin"))) > 0
    for member, original in expected.items():
        assert apk.read(member) == original.read_bytes(), member
        if member.endswith(".mp3"):
            assert apk.getinfo(member).compress_type == ZIP_STORED, f"MP3 not seekable: {member}"
    print(f"Verified Android permissions, identity, and all {len(expected)} packaged web files.")
PY

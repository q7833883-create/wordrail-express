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
import json
import sys

# AppUpdates.MAX_APK is enforced by previously shipped app versions.
size = Path(sys.argv[1]).stat().st_size
assert size <= 100 * 1024 * 1024, f"APK exceeds the installed app's 100 MiB update limit: {size}"
with ZipFile(sys.argv[1]) as apk:
    assert "classes.dex" in apk.namelist()
    root = Path("dist")
    expected = {f"assets/www/{path.relative_to(root)}": path for path in root.rglob("*") if path.is_file()}
    actual = {path for path in apk.namelist() if path.startswith("assets/www/") and not path.endswith("/")}
    missing = sorted(set(expected) - actual)
    extra = sorted(actual - set(expected))
    assert not missing and not extra, f"Android and web game file lists differ; missing={missing[:8]}, extra={extra[:8]}"
    cet_root = "assets/www/audio/cet-v1/"
    inventory = json.loads(apk.read(cet_root + "inventory.json"))
    n4 = sum(p.startswith(cet_root + "4/") and p.endswith(".mp3") for p in actual)
    n6 = sum(p.startswith(cet_root + "6/") and p.endswith(".mp3") for p in actual)
    assert n4 + len(inventory["shared"]) == 3442 and n6 == 5117, "APK CET coverage differs"
    assert all(cet_root + "6/" + word + ".mp3" in actual for word in inventory["shared"]), "APK shared voices are missing"
    assert len(list(root.glob("assets/*.js"))) > 0
    assert len(list(root.glob("audio/us-v1/*.bin"))) > 0
    for member, original in expected.items():
        assert apk.read(member) == original.read_bytes(), member
        if member.endswith(".mp3"):
            assert apk.getinfo(member).compress_type == ZIP_STORED, f"MP3 not seekable: {member}"
    print(f"Verified Android permissions, identity, and all {len(expected)} packaged web files.")
PY

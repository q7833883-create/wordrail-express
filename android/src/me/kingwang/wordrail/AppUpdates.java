package me.kingwang.wordrail;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.WebView;
import android.widget.Toast;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

final class AppUpdates {
    static final int INSTALL_PERMISSION = 41;
    static final String APK_NAME = "wordrail-update.apk";
    private static final String APP_ID = "me.kingwang.wordrail";
    private static final String RELEASES = "https://github.com/q7833883-create/wordrail-express/releases/";
    private static final String TAG_PAGE = RELEASES + "tag/";
    private static final Pattern TAG = Pattern.compile("android-v([0-9]+\\.[0-9]+\\.[0-9]+)-([0-9]{1,9})");
    private static final Pattern CHECKSUM = Pattern.compile("^[0-9a-fA-F]{64}");
    private static final long MAX_APK = 100L * 1024 * 1024;

    private final Activity activity;
    private final WebView web;
    private Release awaitingPermission;
    private boolean foreground;
    private File readyToInstall;

    AppUpdates(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    void check() {
        if (!APP_ID.equals(activity.getPackageName())) return;
        new Thread(() -> {
            try {
                Release release = latest();
                if (release.code > installedCode()) {
                    activity.runOnUiThread(() -> offerOnTitle(release, 12));
                }
            } catch (Exception ignored) {
                // Checking for updates is optional. Offline launches still play normally.
            }
        }, "wordrail-update-check").start();
    }

    void setForeground(boolean visible) {
        foreground = visible;
        if (visible && readyToInstall != null) {
            File apk = readyToInstall;
            readyToInstall = null;
            install(apk);
        }
    }

    private void offerOnTitle(Release release, int retries) {
        if (!available()) return;
        web.evaluateJavascript("document.getElementById('app')?.dataset.phase ?? null", phase -> {
            if (!available()) return;
            if ("\"title\"".equals(phase)) {
                new AlertDialog.Builder(activity)
                    .setTitle("发现新版本 v" + release.version)
                    .setMessage("下载安装后，词本和成绩会保留。")
                    .setNegativeButton("稍后", null)
                    .setPositiveButton("下载更新", (dialog, which) -> requestInstall(release))
                    .show();
            } else if ("null".equals(phase) && retries > 0) {
                web.postDelayed(() -> offerOnTitle(release, retries - 1), 500);
            }
        });
    }

    private boolean available() {
        return foreground && !activity.isFinishing() && !activity.isDestroyed();
    }

    private void requestInstall(Release release) {
        if (Build.VERSION.SDK_INT >= 26 && !activity.getPackageManager().canRequestPackageInstalls()) {
            new AlertDialog.Builder(activity)
                .setTitle("允许安装更新")
                .setMessage("安卓需要允许词轨快线安装应用。开启后返回游戏即可继续。")
                .setNegativeButton("取消", null)
                .setPositiveButton("前往设置", (dialog, which) -> {
                    try {
                        awaitingPermission = release;
                        activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + APP_ID)), INSTALL_PERMISSION);
                    } catch (ActivityNotFoundException error) {
                        awaitingPermission = null;
                        notifyUser("请在系统设置中允许词轨快线安装应用");
                    }
                }).show();
        } else {
            download(release);
        }
    }

    void permissionResult() {
        Release release = awaitingPermission;
        awaitingPermission = null;
        if (release != null && Build.VERSION.SDK_INT >= 26
            && activity.getPackageManager().canRequestPackageInstalls()) download(release);
    }

    private int installedCode() throws PackageManager.NameNotFoundException {
        return activity.getPackageManager().getPackageInfo(APP_ID, 0).versionCode;
    }

    private static Release latest() throws IOException {
        HttpURLConnection connection = connect(new URL(RELEASES + "latest"));
        try {
            int status = connection.getResponseCode();
            String location = connection.getHeaderField("Location");
            if (status < 300 || status >= 400 || location == null) throw new IOException("Release unavailable");
            String target = new URL(connection.getURL(), location).toString();
            if (!target.startsWith(TAG_PAGE)) throw new IOException("Unexpected release location");
            return Release.parse(target.substring(TAG_PAGE.length()));
        } finally {
            connection.disconnect();
        }
    }

    private void download(Release release) {
        AlertDialog progress = new AlertDialog.Builder(activity).setTitle("正在下载更新")
            .setMessage("下载完成后，安卓会提示你确认安装。").setCancelable(false).show();
        new Thread(() -> {
            try {
                File apk = fetchApk(release);
                activity.runOnUiThread(() -> {
                    if (activity.isDestroyed() || activity.isFinishing()) return;
                    progress.dismiss();
                    if (foreground) install(apk);
                    else readyToInstall = apk;
                });
            } catch (Exception error) {
                activity.runOnUiThread(() -> {
                    if (activity.isDestroyed() || activity.isFinishing()) return;
                    progress.dismiss();
                    notifyUser("下载或校验失败，请稍后重试");
                });
            }
        }, "wordrail-update-download").start();
    }

    private File fetchApk(Release release) throws Exception {
        String url = RELEASES + "download/" + release.tag + "/wordrail.apk";
        HttpURLConnection checksum = assetConnection(url + ".sha256");
        String expected;
        try (InputStream in = checksum.getInputStream()) {
            ByteArrayOutputStream data = new ByteArrayOutputStream();
            transfer(in, (buffer, count) -> data.write(buffer, 0, count), 4096);
            Matcher token = CHECKSUM.matcher(new String(data.toByteArray(), StandardCharsets.US_ASCII));
            if (!token.find()) throw new IOException("Missing checksum");
            expected = token.group().toLowerCase(Locale.ROOT);
        } finally {
            checksum.disconnect();
        }

        File apk = new File(activity.getCacheDir(), APK_NAME);
        File temp = new File(activity.getCacheDir(), "wordrail-update.partial.apk");
        MessageDigest sha = MessageDigest.getInstance("SHA-256");
        try {
            HttpURLConnection source = assetConnection(url);
            try (InputStream in = source.getInputStream(); FileOutputStream out = new FileOutputStream(temp)) {
                transfer(in, (buffer, count) -> { sha.update(buffer, 0, count); out.write(buffer, 0, count); }, MAX_APK);
            } finally {
                source.disconnect();
            }
            StringBuilder actual = new StringBuilder();
            for (byte value : sha.digest()) actual.append(String.format(Locale.ROOT, "%02x", value & 255));
            if (!expected.contentEquals(actual)) throw new IOException("APK checksum mismatch");
            PackageInfo info = activity.getPackageManager().getPackageArchiveInfo(temp.getPath(), 0);
            if (info == null || !APP_ID.equals(info.packageName) || info.versionCode != release.code
                || info.versionCode <= installedCode()) throw new IOException("APK version mismatch");
            if (apk.exists() && !apk.delete()) throw new IOException("Could not replace prior download");
            if (!temp.renameTo(apk)) throw new IOException("Could not save APK");
            return apk;
        } finally {
            if (temp.exists()) temp.delete();
        }
    }

    private HttpURLConnection assetConnection(String address) throws IOException {
        URL url = new URL(address);
        for (int i = 0; i < 5; i++) {
            String host = url.getHost();
            if (!"https".equals(url.getProtocol())
                || (!"github.com".equals(host) && !"release-assets.githubusercontent.com".equals(host)
                    && !"objects.githubusercontent.com".equals(host))) throw new IOException("Unexpected asset host");
            HttpURLConnection connection = connect(url);
            int status;
            String location;
            try {
                status = connection.getResponseCode();
                if (status == 200) return connection;
                location = connection.getHeaderField("Location");
            } catch (IOException error) {
                connection.disconnect();
                throw error;
            }
            connection.disconnect();
            if (status < 300 || status >= 400 || location == null) throw new IOException("Asset unavailable");
            url = new URL(url, location);
        }
        throw new IOException("Too many redirects");
    }

    private static HttpURLConnection connect(URL url) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setInstanceFollowRedirects(false);
        connection.setConnectTimeout(8000);
        connection.setReadTimeout(15000);
        connection.setUseCaches(false);
        return connection;
    }

    private interface Sink { void write(byte[] buffer, int count) throws IOException; }

    private static void transfer(InputStream in, Sink sink, long limit) throws IOException {
        long total = 0;
        byte[] buffer = new byte[32768];
        for (int count; (count = in.read(buffer)) != -1;) {
            total += count;
            if (total > limit) throw new IOException("File too large");
            sink.write(buffer, count);
        }
        if (total == 0) throw new IOException("Empty file");
    }

    private void install(File apk) {
        Uri uri = Uri.parse("content://" + APP_ID + ".updates/" + apk.getName());
        Intent intent = new Intent(Intent.ACTION_VIEW).setDataAndType(uri, UpdateApkProvider.APK_TYPE)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        try {
            activity.startActivity(intent);
        } catch (ActivityNotFoundException | SecurityException error) {
            notifyUser("无法打开安卓安装程序");
        }
    }

    private void notifyUser(String text) { Toast.makeText(activity, text, Toast.LENGTH_LONG).show(); }

    static final class Release {
        final String tag, version;
        final int code;
        private Release(String tag, String version, int code) { this.tag=tag; this.version=version; this.code=code; }
        static Release parse(String tag) throws IOException {
            Matcher valid = TAG.matcher(tag);
            if (!valid.matches()) throw new IOException("Invalid release tag");
            return new Release(tag, valid.group(1), Integer.parseInt(valid.group(2)));
        }
    }
}

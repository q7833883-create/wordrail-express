package me.kingwang.wordrail;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.SystemClock;
import android.provider.Settings;
import android.view.ViewGroup;
import android.webkit.WebView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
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
    static final Pattern UPDATE_APK = Pattern.compile("wordrail-update-v[0-9]+\\.[0-9]+\\.[0-9]+-[0-9]{1,9}\\.apk");
    private static final String APP_ID = "me.kingwang.wordrail";
    private static final String RELEASES = "https://github.com/q7833883-create/wordrail-express/releases/";
    private static final String TAG_PAGE = RELEASES + "tag/";
    private static final Pattern TAG = Pattern.compile("android-v([0-9]+\\.[0-9]+\\.[0-9]+)-([0-9]{1,9})");
    private static final Pattern CHECKSUM = Pattern.compile("^[0-9a-fA-F]{64}");
    private static final long MAX_APK = 100L * 1024 * 1024;

    private final Activity activity;
    private final WebView web;
    private File awaitingPermission;
    private boolean foreground;
    private File readyToInstall;
    private boolean checking;
    private boolean manualCheck;
    private AlertDialog checkingDialog;
    private AlertDialog offerDialog;
    private boolean downloading;
    private Release downloadedRelease;
    private File downloadedApk;

    AppUpdates(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    void check() {
        check(false);
    }

    void checkManually() {
        if (!available()) return;
        if (!APP_ID.equals(activity.getPackageName())) {
            notifyUser("测试版请从正式发布页获取更新");
            return;
        }
        if (downloading || awaitingPermission != null || (offerDialog != null && offerDialog.isShowing())) return;
        check(true);
    }

    private void check(boolean manual) {
        if (!APP_ID.equals(activity.getPackageName())) return;
        if (manual && !manualCheck) {
            manualCheck = true;
            checkingDialog = new AlertDialog.Builder(activity).setTitle("检查更新")
                .setMessage("正在查找最新版本…").setCancelable(false).show();
        }
        if (checking) return;
        checking = true;
        new Thread(() -> {
            try {
                Release release = latest();
                boolean newer = release.code > installedCode();
                activity.runOnUiThread(() -> finishCheck(newer ? release : null, false));
            } catch (Exception error) {
                activity.runOnUiThread(() -> finishCheck(null, true));
            }
        }, "wordrail-update-check").start();
    }

    private void finishCheck(Release release, boolean failed) {
        checking = false;
        boolean manual = manualCheck;
        manualCheck = false;
        if (activity.isDestroyed() || activity.isFinishing()) return;
        if (checkingDialog != null) {
            checkingDialog.dismiss();
            checkingDialog = null;
        }
        if (!available()) return;
        if (manual) {
            if (release != null) offer(release);
            else new AlertDialog.Builder(activity).setTitle("检查更新")
                .setMessage(failed ? "暂时无法连接更新服务，请联网后重试。" : "当前已是最新版本。")
                .setPositiveButton("确定", null).show();
        } else if (release != null) offerOnTitle(release, 12);
    }

    void setForeground(boolean visible) {
        foreground = visible;
        if (visible && readyToInstall != null) {
            File apk = readyToInstall;
            readyToInstall = null;
            requestInstall(apk);
        }
    }

    private void offerOnTitle(Release release, int retries) {
        if (!available()) return;
        web.evaluateJavascript("document.getElementById('app')?.dataset.phase ?? null", phase -> {
            if (!available() || checking || downloading) return;
            if ("\"title\"".equals(phase)) {
                offer(release);
            } else if ("null".equals(phase) && retries > 0) {
                web.postDelayed(() -> offerOnTitle(release, retries - 1), 500);
            }
        });
    }

    private void offer(Release release) {
        if (offerDialog != null && offerDialog.isShowing()) return;
        offerDialog = new AlertDialog.Builder(activity)
            .setTitle("发现新版本 v" + release.version)
            .setMessage("下载安装后，词本和成绩会保留。")
            .setNegativeButton("稍后", null)
            .setPositiveButton("下载更新", (dialog, which) -> download(release))
            .show();
    }

    private boolean available() {
        return foreground && !activity.isFinishing() && !activity.isDestroyed();
    }

    private void requestInstall(File apk) {
        if (Build.VERSION.SDK_INT >= 26 && !activity.getPackageManager().canRequestPackageInstalls()) {
            new AlertDialog.Builder(activity)
                .setTitle("允许安装更新")
                .setMessage("安卓需要允许单词快跑安装应用。开启后返回游戏即可继续。")
                .setNegativeButton("取消", null)
                .setPositiveButton("前往设置", (dialog, which) -> {
                    try {
                        awaitingPermission = apk;
                        activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:" + APP_ID)), INSTALL_PERMISSION);
                    } catch (ActivityNotFoundException error) {
                        awaitingPermission = null;
                        notifyUser("请在系统设置中允许单词快跑安装应用");
                    }
                }).show();
        } else {
            install(apk);
        }
    }

    void permissionResult() {
        File apk = awaitingPermission;
        awaitingPermission = null;
        if (apk != null && Build.VERSION.SDK_INT >= 26
            && activity.getPackageManager().canRequestPackageInstalls()) install(apk);
    }

    private int installedCode() throws PackageManager.NameNotFoundException {
        return activity.getPackageManager().getPackageInfo(APP_ID, 0).versionCode;
    }

    private static Release latest() throws IOException {
        // The fixed latest URL can still redirect to the previous release soon after publishing.
        HttpURLConnection connection = connect(new URL(RELEASES + "latest?wordrail_check=" + System.currentTimeMillis()));
        connection.setRequestProperty("Cache-Control", "no-cache");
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
        if (downloading || activity.isDestroyed() || activity.isFinishing()) return;
        downloading = true;
        LinearLayout content = new LinearLayout(activity);
        content.setOrientation(LinearLayout.VERTICAL);
        int inset = Math.round(24 * activity.getResources().getDisplayMetrics().density);
        content.setPadding(inset, inset / 2, inset, inset);
        ProgressBar bar = new ProgressBar(activity, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(100);
        bar.setIndeterminate(false);
        bar.setProgress(0);
        TextView label = new TextView(activity);
        label.setText("正在连接下载服务… · 0%");
        label.setPadding(0, inset / 2, 0, 0);
        content.addView(bar, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT,
            Math.round(16 * activity.getResources().getDisplayMetrics().density)));
        content.addView(label);
        AlertDialog progress = new AlertDialog.Builder(activity).setTitle("正在下载 v" + release.version)
            .setView(content).setCancelable(false).show();
        if (downloadedRelease != null && downloadedRelease.tag.equals(release.tag)
            && downloadedApk != null && downloadedApk.isFile()) {
            finishDownload(progress, bar, label, downloadedApk);
            return;
        }
        DownloadProgress reporter = new DownloadProgress() {
            private long last;
            @Override public void update(long bytes, long size) {
                long now = SystemClock.elapsedRealtime();
                if (bytes > 0 && bytes != size && now - last < 180) return;
                last = now;
                activity.runOnUiThread(() -> {
                    if (!progress.isShowing() || activity.isDestroyed()) return;
                    if (size > 0) {
                        int percent = (int) Math.min(100, bytes * 100 / size);
                        bar.setIndeterminate(false);
                        bar.setProgress(percent);
                        label.setText(String.format(Locale.ROOT, "%d%% · %.1f / %.1f MB", percent,
                            megabytes(bytes), megabytes(size)));
                    } else {
                        bar.setIndeterminate(true);
                        label.setText(String.format(Locale.ROOT, "已下载 %.1f MB", megabytes(bytes)));
                    }
                });
            }
            @Override public void verifying() {
                activity.runOnUiThread(() -> {
                    if (!progress.isShowing() || activity.isDestroyed()) return;
                    bar.setIndeterminate(true);
                    label.setText("下载完成，正在校验安装包…");
                });
            }
        };
        new Thread(() -> {
            try {
                File apk = fetchApk(release, reporter);
                activity.runOnUiThread(() -> {
                    if (activity.isDestroyed() || activity.isFinishing()) return;
                    downloadedRelease = release;
                    downloadedApk = apk;
                    finishDownload(progress, bar, label, apk);
                });
            } catch (Exception error) {
                activity.runOnUiThread(() -> {
                    downloading = false;
                    if (activity.isDestroyed() || activity.isFinishing()) return;
                    progress.dismiss();
                    notifyUser("下载或校验失败，请稍后重试");
                });
            }
        }, "wordrail-update-download").start();
    }

    private void finishDownload(AlertDialog dialog, ProgressBar bar, TextView label, File apk) {
        bar.setIndeterminate(false);
        bar.setProgress(100);
        label.setText("100% · 校验通过，准备安装");
        bar.postDelayed(() -> {
            downloading = false;
            if (activity.isDestroyed() || activity.isFinishing()) return;
            dialog.dismiss();
            if (foreground) requestInstall(apk);
            else readyToInstall = apk;
        }, 550);
    }

    private interface DownloadProgress {
        void update(long bytes, long size);
        void verifying();
    }

    private static double megabytes(long bytes) { return bytes / (1024.0 * 1024.0); }

    private File fetchApk(Release release, DownloadProgress progress) throws Exception {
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

        File apk = new File(activity.getCacheDir(), apkName(release.version, release.code));
        File temp = new File(activity.getCacheDir(), "wordrail-update.partial.apk");
        MessageDigest sha = MessageDigest.getInstance("SHA-256");
        try {
            HttpURLConnection source = assetConnection(url);
            try {
                long size = source.getContentLength();
                if (size > MAX_APK) throw new IOException("File too large");
                long[] bytes = {0};
                progress.update(0, size);
                try (InputStream in = source.getInputStream(); FileOutputStream out = new FileOutputStream(temp)) {
                    transfer(in, (buffer, count) -> {
                        sha.update(buffer, 0, count);
                        out.write(buffer, 0, count);
                        bytes[0] += count;
                        progress.update(bytes[0], size);
                    }, MAX_APK);
                }
                if (size > 0 && bytes[0] != size) throw new IOException("APK length mismatch");
            } finally {
                source.disconnect();
            }
            progress.verifying();
            StringBuilder actual = new StringBuilder();
            for (byte value : sha.digest()) actual.append(String.format(Locale.ROOT, "%02x", value & 255));
            if (!expected.contentEquals(actual)) throw new IOException("APK checksum mismatch");
            PackageInfo info = activity.getPackageManager().getPackageArchiveInfo(temp.getPath(), 0);
            if (info == null || !APP_ID.equals(info.packageName) || !release.version.equals(info.versionName)
                || info.versionCode != release.code
                || info.versionCode <= installedCode()) throw new IOException("APK version mismatch");
            if (apk.exists() && !apk.delete()) throw new IOException("Could not replace prior download");
            if (!temp.renameTo(apk)) throw new IOException("Could not save APK");
            File[] oldUpdates = activity.getCacheDir().listFiles((dir, name) ->
                UPDATE_APK.matcher(name).matches() && !name.equals(apk.getName()));
            if (oldUpdates != null) for (File old : oldUpdates) old.delete();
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

    private static String apkName(String version, int code) {
        return "wordrail-update-v" + version + "-" + code + ".apk";
    }

    private void install(File apk) {
        try {
            PackageInfo info = activity.getPackageManager().getPackageArchiveInfo(apk.getPath(), 0);
            if (info == null || !APP_ID.equals(info.packageName) || info.versionCode <= installedCode()
                || !apkName(info.versionName, info.versionCode).equals(apk.getName())) {
                throw new IOException("APK version mismatch");
            }
        } catch (IOException | PackageManager.NameNotFoundException error) {
            downloadedApk = null;
            downloadedRelease = null;
            notifyUser("安装包版本校验失败，请重新检查更新");
            return;
        }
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

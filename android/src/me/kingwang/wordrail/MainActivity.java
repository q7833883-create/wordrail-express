package me.kingwang.wordrail;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.res.AssetFileDescriptor;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.ViewGroup;
import android.webkit.RenderProcessGoneDetail;
import android.widget.Button;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Map;
import java.util.Collections;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final Pattern RANGE = Pattern.compile("bytes=([0-9]*)-([0-9]*)");
    private WebView web;
    private AppUpdates updates;
    private boolean foreground;
    private long lastRecovery = -10000;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        openGame(state, false);
    }

    private void openGame(Bundle state, boolean recovery) {
        web = new WebView(this);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setMediaPlaybackRequiresUserGesture(true);
        web.setBackgroundColor(0xff143638);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                if (view != web) return true;
                if (updates != null) updates.setForeground(false);
                updates = null;
                web = null;
                if (view.getParent() instanceof ViewGroup)
                    ((ViewGroup) view.getParent()).removeView(view);
                view.destroy();
                getWindow().getDecorView().post(() -> {
                    if (web == null && foreground && !isFinishing() && !isDestroyed()) recoverGame();
                });
                return true;
            }

            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (local(url) && "GET".equals(request.getMethod())) return asset(request);
                if (!request.isForMainFrame() && CloudRequests.allows(url.getScheme(),
                        url.getEncodedAuthority(), url.getEncodedPath(), request.getMethod())) return null;
                return empty(403, "Forbidden");
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (local(url) && "/settings/check-update".equals(url.getEncodedPath())) {
                    if (view == web && request.isForMainFrame() && request.hasGesture()
                        && "GET".equals(request.getMethod()) && url.getEncodedQuery() == null
                        && url.getEncodedFragment() == null && updates != null) updates.checkManually();
                    return true;
                }
                if (local(url)) return false;
                if (request.isForMainFrame() && request.hasGesture() && "https".equals(url.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, url)); }
                    catch (ActivityNotFoundException error) {
                        Toast.makeText(MainActivity.this, "未找到可打开链接的浏览器", Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
        });
        setContentView(web);
        updates = new AppUpdates(this, web);
        if (state == null || web.restoreState(state) == null)
            web.loadUrl("https://" + HOST + "/index.html" + (recovery ? "?graphics-recovery=1" : ""));
        updates.setForeground(foreground);
        if (!recovery) updates.check();
    }

    private static boolean local(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getEncodedAuthority());
    }

    private WebResourceResponse asset(WebResourceRequest request) {
        String path = request.getUrl().getPath();
        if (path == null || !path.matches("/[A-Za-z0-9_./-]+")) return empty(404, "Not Found");
        for (String segment : path.substring(1).split("/"))
            if (segment.isEmpty() || segment.equals(".") || segment.equals("..")) return empty(404, "Not Found");
        String name = "www" + path;
        try {
            if (path.endsWith(".mp3")) {
                for (Map.Entry<String, String> header : request.getRequestHeaders().entrySet())
                    if ("range".equalsIgnoreCase(header.getKey())) return audioRange(name, header.getValue());
            }
            return new WebResourceResponse(mime(path), textAsset(path) ? "UTF-8" : null,
                200, "OK", Collections.singletonMap("Cache-Control", "no-store"), getAssets().open(name));
        } catch (IOException error) {
            return empty(404, "Not Found");
        }
    }

    private WebResourceResponse audioRange(String name, String header) throws IOException {
        try (AssetFileDescriptor fd = getAssets().openFd(name)) {
            long size = fd.getLength();
            Matcher match = RANGE.matcher(header);
            if (!match.matches() || size <= 0) return unsatisfiable(size);
            long start;
            long end;
            try {
                if (match.group(1).isEmpty()) {
                    start = Math.max(0, size - Long.parseLong(match.group(2)));
                    end = size - 1;
                } else {
                    start = Long.parseLong(match.group(1));
                    end = match.group(2).isEmpty() ? size - 1 : Math.min(size - 1, Long.parseLong(match.group(2)));
                }
            } catch (NumberFormatException error) { return unsatisfiable(size); }
            if (start >= size || end < start) return unsatisfiable(size);
            byte[] data = new byte[(int)(end - start + 1)]; // Packaged voice clips only.
            try (InputStream stream = fd.createInputStream()) {
                long remaining = start;
                while (remaining > 0) {
                    long skipped = stream.skip(remaining);
                    if (skipped <= 0) throw new IOException("Truncated audio");
                    remaining -= skipped;
                }
                for (int offset = 0; offset < data.length;) {
                    int read = stream.read(data, offset, data.length - offset);
                    if (read < 0) throw new IOException("Truncated audio");
                    offset += read;
                }
            }
            java.util.HashMap<String, String> headers = new java.util.HashMap<>();
            headers.put("Cache-Control", "no-store");
            headers.put("Accept-Ranges", "bytes");
            headers.put("Content-Range", "bytes " + start + "-" + end + "/" + size);
            headers.put("Content-Length", Integer.toString(data.length));
            return new WebResourceResponse("audio/mpeg", null, 206, "Partial Content", headers, new ByteArrayInputStream(data));
        }
    }

    private static WebResourceResponse unsatisfiable(long size) {
        return new WebResourceResponse("text/plain", "UTF-8", 416, "Range Not Satisfiable",
            Collections.singletonMap("Content-Range", "bytes */" + size), new ByteArrayInputStream(new byte[0]));
    }

    private static WebResourceResponse empty(int status, String reason) {
        return new WebResourceResponse("text/plain", "UTF-8", status, reason,
            Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private static boolean textAsset(String p) {
        return p.endsWith(".html") || p.endsWith(".js") || p.endsWith(".css") || p.endsWith(".svg")
            || p.endsWith(".json") || p.endsWith(".txt") || p.endsWith(".md");
    }

    private static String mime(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".webp")) return "image/webp";
        return textAsset(p) ? "text/plain" : "application/octet-stream";
    }

    private void recoverGame() {
        long now = SystemClock.elapsedRealtime();
        if (now - lastRecovery < 8000) {
            // A second rapid exit must not produce a reload loop.
            Button retry = new Button(this);
            retry.setText("画面未恢复，点此重新打开游戏");
            retry.setOnClickListener(v -> { lastRecovery = SystemClock.elapsedRealtime(); openGame(null, true); });
            setContentView(retry);
            return;
        }
        lastRecovery = now;
        openGame(null, true);
    }

    @Override protected void onPause() {
        foreground = false;
        if (updates != null) updates.setForeground(false);
        if (web != null) web.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        foreground = true;
        if (web == null) { recoverGame(); return; }
        web.onResume();
        web.invalidate();
        web.evaluateJavascript("window.dispatchEvent(new Event('wordrail-foreground'))", null);
        if (updates != null) updates.setForeground(true);
    }
    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (updates != null && requestCode == AppUpdates.INSTALL_PERMISSION) updates.permissionResult();
    }
    @Override protected void onSaveInstanceState(Bundle state) { if (web != null) web.saveState(state); super.onSaveInstanceState(state); }
    @Override public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
    @Override protected void onDestroy() { if (web != null) web.destroy(); super.onDestroy(); }
}

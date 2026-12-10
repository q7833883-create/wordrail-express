package me.kingwang.wordrail;

final class CloudRequests {
    private CloudRequests() {}

    static boolean allows(String scheme, String authority, String path, String method) {
        if (!"https".equals(scheme) || !"sync.kingwang.me".equals(authority) || path == null) return false;
        switch (path) {
            case "/wordrail-sync/v1/save":
                return "GET".equals(method) || "POST".equals(method) || "OPTIONS".equals(method);
            case "/wordrail-sync/v1/auth/email/send":
            case "/wordrail-sync/v1/auth/email/verify":
            case "/wordrail-sync/v1/auth/refresh":
            case "/wordrail-sync/v1/auth/logout":
                return "POST".equals(method) || "OPTIONS".equals(method);
            default:
                return false;
        }
    }
}

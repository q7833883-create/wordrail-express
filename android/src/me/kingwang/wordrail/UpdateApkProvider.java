package me.kingwang.wordrail;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Only the verified update is readable through the installer's URI grant. */
public final class UpdateApkProvider extends ContentProvider {
    static final String APK_TYPE = "application/vnd.android.package-archive";
    @Override public boolean onCreate() { return true; }

    private File apk(Uri uri) {
        String name = uri.getLastPathSegment();
        if (getContext() == null || name == null || uri.getPathSegments().size() != 1
            || !AppUpdates.UPDATE_APK.matcher(name).matches()) return null;
        File file = new File(getContext().getCacheDir(), name);
        return file.isFile() ? file : null;
    }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        File file = apk(uri);
        if (file == null || !"r".equals(mode)) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(file, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override public String getType(Uri uri) { return apk(uri) == null ? null : APK_TYPE; }

    @Override public Cursor query(Uri uri, String[] projection, String selection, String[] args, String sort) {
        File file = apk(uri);
        if (file == null) return null;
        String[] columns = projection == null ? new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE} : projection;
        MatrixCursor result = new MatrixCursor(columns, 1);
        Object[] values = new Object[columns.length];
        for (int i = 0; i < columns.length; i++) {
            if (OpenableColumns.DISPLAY_NAME.equals(columns[i])) values[i] = file.getName();
            if (OpenableColumns.SIZE.equals(columns[i])) values[i] = file.length();
        }
        result.addRow(values);
        return result;
    }

    @Override public Uri insert(Uri uri, ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues values, String selection, String[] args) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri uri, String selection, String[] args) { throw new UnsupportedOperationException(); }
}

package com.omar.barmegny;

import android.content.Context;
import android.webkit.JavascriptInterface;

public class AppBridge {

    private final Context ctx;

    AppBridge(Context context) {
        this.ctx = context;
    }

    @JavascriptInterface
    public String appVersion() {
        return BuildConfig.VERSION_NAME;
    }

    @JavascriptInterface
    public int getDailyHour() {
        return Reminder.savedHour(ctx);
    }

    @JavascriptInterface
    public void setDailyHour(int hour) {
        Reminder.schedule(ctx, hour);
    }
}

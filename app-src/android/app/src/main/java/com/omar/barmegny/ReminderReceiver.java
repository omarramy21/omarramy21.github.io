package com.omar.barmegny;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        Reminder.notifyNow(context);
        Reminder.schedule(context, Reminder.savedHour(context));
    }
}

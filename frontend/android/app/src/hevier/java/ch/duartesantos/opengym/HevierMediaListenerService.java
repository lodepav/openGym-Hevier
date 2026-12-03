package ch.duartesantos.opengym;

import android.service.notification.NotificationListenerService;

/**
 * [hevier] The music card on the heart rate page (hevier/DECISIONS.md D152). Android lets an app
 * see other apps' media sessions only while the user has given one of its notification listeners
 * access; this is that listener, and HevierMediaSessionPlugin names it. It reads no notification.
 */
public class HevierMediaListenerService extends NotificationListenerService {
    @Override
    public void onListenerConnected() {
        // The access is what counts, not the binding: unbound, the app is not kept running in the background.
        requestUnbind();
    }
}

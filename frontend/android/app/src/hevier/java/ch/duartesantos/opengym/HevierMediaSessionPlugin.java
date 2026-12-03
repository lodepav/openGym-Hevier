package ch.duartesantos.opengym;

import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.util.List;

/**
 * [hevier] The music card on the heart rate page (hevier/DECISIONS.md D152,
 * frontend/src/hevier/lib/media-session-run.js): what plays on the phone, from Android's media
 * sessions, and its play, pause and skip. Android shows other apps' sessions only to an app whose
 * notification listener (HevierMediaListenerService) has access, which the user grants in
 * Android's settings. It listens only between start and stop, and not while the app is in the
 * background.
 *
 *   const M = registerPlugin('HevierMediaSession')
 *   await M.isAccessGranted()        // { granted }
 *   await M.openAccessSettings()
 *   await M.start()                  // { granted, media }: media as in the event, null when nothing plays
 *   await M.stop()
 *   await M.playPause(); await M.previous(); await M.next()
 *   M.addListener('media', ({ granted, media }) => …)
 *     media: { pkg, app, icon?, title, artist, artKey, art?, playing, position, duration, speed, at,
 *              canPrev, canNext }. icon and art (data URLs) come only when they change: with the
 *              same pkg / artKey, keep the last ones. position, duration in ms; at, the wall-clock
 *              time position was taken, to move it on by speed while playing.
 */
@CapacitorPlugin(name = "HevierMediaSession")
public class HevierMediaSessionPlugin extends Plugin {
    private static final int ART_PX = 192;
    private static final int ICON_PX = 96;

    private final Handler main = new Handler(Looper.getMainLooper());
    private boolean wanted;      // between start and stop
    private boolean attached;    // listening to the session list
    private MediaController current;
    private String sentIcon;     // the pkg whose icon JS has
    private String sentArt;      // the artKey whose art JS has

    private final MediaSessionManager.OnActiveSessionsChangedListener sessions = list -> pick(list);

    private final MediaController.Callback callback = new MediaController.Callback() {
        @Override
        public void onPlaybackStateChanged(PlaybackState state) {
            // A paused session may have given way to one that plays.
            pick(null);
        }

        @Override
        public void onMetadataChanged(MediaMetadata metadata) {
            emit();
        }

        @Override
        public void onSessionDestroyed() {
            pick(null);
        }
    };

    private ComponentName listener() {
        return new ComponentName(getContext(), HevierMediaListenerService.class);
    }

    private boolean granted() {
        NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
        return nm != null && nm.isNotificationListenerAccessGranted(listener());
    }

    private MediaSessionManager manager() {
        return (MediaSessionManager) getContext().getSystemService(Context.MEDIA_SESSION_SERVICE);
    }

    @PluginMethod
    public void isAccessGranted(PluginCall call) {
        JSObject o = new JSObject();
        o.put("granted", granted());
        call.resolve(o);
    }

    @PluginMethod
    public void openAccessSettings(PluginCall call) {
        // The app's own page first (Android 11 on), else the list of every app with access.
        Intent detail = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_DETAIL_SETTINGS)
            .putExtra(Settings.EXTRA_NOTIFICATION_LISTENER_COMPONENT_NAME, listener().flattenToString())
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            getContext().startActivity(detail);
        } catch (ActivityNotFoundException e) {
            try {
                getContext().startActivity(new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } catch (ActivityNotFoundException e2) {
                call.reject("no settings", "unavailable");
                return;
            }
        }
        call.resolve();
    }

    @PluginMethod
    public void start(PluginCall call) {
        main.post(() -> {
            wanted = true;
            sentIcon = null;
            sentArt = null;
            attach();
            JSObject o = new JSObject();
            o.put("granted", attached);
            o.put("media", attached ? media() : JSObject.NULL);
            call.resolve(o);
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            wanted = false;
            detach();
            call.resolve();
        });
    }

    @PluginMethod
    public void playPause(PluginCall call) {
        control(call, "playPause");
    }

    @PluginMethod
    public void previous(PluginCall call) {
        control(call, "previous");
    }

    @PluginMethod
    public void next(PluginCall call) {
        control(call, "next");
    }

    private void control(PluginCall call, String what) {
        main.post(() -> {
            MediaController c = current;
            if (c == null) {
                call.reject("nothing plays", "none");
                return;
            }
            MediaController.TransportControls tc = c.getTransportControls();
            if ("previous".equals(what)) tc.skipToPrevious();
            else if ("next".equals(what)) tc.skipToNext();
            else if (playing(c.getPlaybackState())) tc.pause();
            else tc.play();
            call.resolve();
        });
    }

    // On the main thread, as every method that touches the state below.
    private void attach() {
        if (attached) {
            pick(null);
            return;
        }
        MediaSessionManager m = manager();
        if (m == null || !granted()) {
            notGranted();
            return;
        }
        try {
            m.addOnActiveSessionsChangedListener(sessions, listener(), main);
            attached = true;
            pick(m.getActiveSessions(listener()));
        } catch (SecurityException e) {
            notGranted();
        }
    }

    private void detach() {
        if (current != null) current.unregisterCallback(callback);
        current = null;
        if (attached) {
            MediaSessionManager m = manager();
            if (m != null) m.removeOnActiveSessionsChangedListener(sessions);
        }
        attached = false;
    }

    // Access revoked, or never given.
    private void notGranted() {
        detach();
        JSObject o = new JSObject();
        o.put("granted", false);
        o.put("media", JSObject.NULL);
        notifyListeners("media", o);
    }

    private static boolean playing(PlaybackState s) {
        int st = s == null ? PlaybackState.STATE_NONE : s.getState();
        return st == PlaybackState.STATE_PLAYING || st == PlaybackState.STATE_BUFFERING;
    }

    /** The session that plays, else the most recent one (the list comes most recent first). */
    private void pick(List<MediaController> list) {
        if (!attached) return;
        if (list == null) {
            try {
                list = manager().getActiveSessions(listener());
            } catch (SecurityException e) {
                notGranted();
                return;
            }
        }
        MediaController next = null;
        for (MediaController c : list) if (playing(c.getPlaybackState())) { next = c; break; }
        if (next == null && !list.isEmpty()) next = list.get(0);
        boolean same = current != null && next != null && current.getSessionToken().equals(next.getSessionToken());
        if (!same) {
            if (current != null) current.unregisterCallback(callback);
            current = next;
            if (current != null) current.registerCallback(callback, main);
        }
        emit();
    }

    private void emit() {
        if (!attached) return;
        JSObject o = new JSObject();
        o.put("granted", true);
        o.put("media", media());
        notifyListeners("media", o);
    }

    private Object media() {
        MediaController c = current;
        MediaMetadata md = c == null ? null : c.getMetadata();
        PlaybackState st = c == null ? null : c.getPlaybackState();
        String title = md == null ? null : first(md, MediaMetadata.METADATA_KEY_DISPLAY_TITLE, MediaMetadata.METADATA_KEY_TITLE);
        if (c == null || title == null || (st != null && st.getState() == PlaybackState.STATE_STOPPED)) return JSObject.NULL;
        String artist = first(md, MediaMetadata.METADATA_KEY_ARTIST, MediaMetadata.METADATA_KEY_ALBUM_ARTIST, MediaMetadata.METADATA_KEY_DISPLAY_SUBTITLE);
        String pkg = c.getPackageName();
        JSObject o = new JSObject();
        o.put("pkg", pkg);
        o.put("title", title);
        o.put("artist", artist == null ? "" : artist);
        PackageManager pm = getContext().getPackageManager();
        String app = "";
        Drawable icon = null;
        try {
            ApplicationInfo ai = pm.getApplicationInfo(pkg, 0);
            app = String.valueOf(pm.getApplicationLabel(ai));
            if (!pkg.equals(sentIcon)) icon = pm.getApplicationIcon(ai);
        } catch (PackageManager.NameNotFoundException e) {
            // Not visible to this app (Android 11's package visibility): no name or icon.
        }
        o.put("app", app);
        if (!pkg.equals(sentIcon)) {
            o.put("icon", icon == null ? null : dataUrl(drawn(icon), Bitmap.CompressFormat.PNG));
            sentIcon = pkg;
        }
        Bitmap art = md.getBitmap(MediaMetadata.METADATA_KEY_ART);
        if (art == null) art = md.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART);
        if (art == null) art = md.getBitmap(MediaMetadata.METADATA_KEY_DISPLAY_ICON);
        String artKey = art == null ? "" : pkg + '|' + title + '|' + artist + '|' + md.getString(MediaMetadata.METADATA_KEY_ALBUM) + '|' + art.getWidth() + 'x' + art.getHeight();
        o.put("artKey", artKey);
        if (!artKey.equals(sentArt)) {
            o.put("art", art == null ? null : dataUrl(scaled(art), Bitmap.CompressFormat.JPEG));
            sentArt = artKey;
        }
        long duration = md.getLong(MediaMetadata.METADATA_KEY_DURATION);
        o.put("duration", Math.max(0, duration));
        o.put("playing", playing(st));
        long actions = st == null ? 0 : st.getActions();
        o.put("canPrev", (actions & PlaybackState.ACTION_SKIP_TO_PREVIOUS) != 0);
        o.put("canNext", (actions & PlaybackState.ACTION_SKIP_TO_NEXT) != 0);
        if (st != null && st.getPosition() >= 0) {
            o.put("position", st.getPosition());
            o.put("speed", st.getPlaybackSpeed());
            // The update time is on the elapsed-realtime clock; JS moves the position on by the wall clock.
            o.put("at", System.currentTimeMillis() - (SystemClock.elapsedRealtime() - st.getLastPositionUpdateTime()));
        } else {
            o.put("position", 0);
            o.put("speed", 0);
            o.put("at", System.currentTimeMillis());
        }
        return o;
    }

    private static String first(MediaMetadata md, String... keys) {
        for (String k : keys) {
            CharSequence v = md.getText(k);
            if (v != null && v.length() > 0) return v.toString();
        }
        return null;
    }

    private static Bitmap scaled(Bitmap b) {
        int w = b.getWidth(), h = b.getHeight(), big = Math.max(w, h);
        if (big <= ART_PX) return b;
        return Bitmap.createScaledBitmap(b, Math.max(1, w * ART_PX / big), Math.max(1, h * ART_PX / big), true);
    }

    private static Bitmap drawn(Drawable d) {
        Bitmap b = Bitmap.createBitmap(ICON_PX, ICON_PX, Bitmap.Config.ARGB_8888);
        d.setBounds(0, 0, ICON_PX, ICON_PX);
        d.draw(new Canvas(b));
        return b;
    }

    private static String dataUrl(Bitmap b, Bitmap.CompressFormat f) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        b.compress(f, 85, out);
        return (f == Bitmap.CompressFormat.PNG ? "data:image/png;base64," : "data:image/jpeg;base64,")
            + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
    }

    @Override
    protected void handleOnResume() {
        // Back from Android's settings, access may have been given or taken.
        main.post(() -> {
            if (!wanted) return;
            sentIcon = null;
            sentArt = null;
            if (attached && !granted()) notGranted();
            else attach();
        });
    }

    @Override
    protected void handleOnPause() {
        main.post(this::detach);
    }

    @Override
    protected void handleOnDestroy() {
        main.post(() -> {
            wanted = false;
            detach();
        });
    }
}

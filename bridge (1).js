// Connects the launcher page to the real TV (runs only inside the Android app).
if (window.Android) {
  const SA = ["android.settings.WIFI_SETTINGS", "android.settings.DISPLAY_SETTINGS", "android.settings.SOUND_SETTINGS",
              "android.settings.SETTINGS", "android.settings.APPLICATION_SETTINGS", "android.settings.DISPLAY_SETTINGS",
              "android.settings.SYNC_SETTINGS", "android.settings.DEVICE_INFO_SETTINGS"];
  const NSA = [null, null, "android.settings.BLUETOOTH_SETTINGS", "android.settings.WIFI_SETTINGS"];
  let PK = [];
  window.refreshApps = function () {
    const list = JSON.parse(Android.getApps());
    PK = list.map(a => a.pkg);
    setApps(list.map(a => ({ label: a.label, pkg: a.pkg, c1: "#1f2937", c2: "#111827", glyph: "", icon: a.icon })));
    paint();
  };
  window.hook = function (r, p, c) {
    if (r === 3 && PK[c]) Android.launch(PK[c]);
    else if (r === 1 && p) Android.settings(SA[c]);
    else if (r === 2 && NSA[c]) Android.settings(NSA[c]);
  };
  window.refreshApps();
}

// Connects the launcher page to the real TV (runs only inside the Android app).
if (window.Android) {
  const SA = ["android.settings.WIFI_SETTINGS","android.settings.DISPLAY_SETTINGS","android.settings.SOUND_SETTINGS",
              "android.settings.SETTINGS","android.settings.APPLICATION_SETTINGS","android.settings.DISPLAY_SETTINGS",
              "android.settings.SYNC_SETTINGS","android.settings.DEVICE_INFO_SETTINGS"];
  const NSA = [null, null, "android.settings.BLUETOOTH_SETTINGS", "android.settings.WIFI_SETTINGS"];
  let PK = [];
  window.refreshApps = function () {
    const list = JSON.parse(Android.getApps()).slice(0, 14);   // grid shows 14 apps for now
    apps.length = 0; PK = []; r0.innerHTML = "";
    list.forEach((a, i) => {
      apps.push([a.label, "#334155", "#0f172a", a.label, "Press OK to open " + a.label + "."]);
      PK.push(a.pkg);
      const d = document.createElement("div");
      d.className = "tile app";
      d.innerHTML = `<div class="ic" style="background:#1f2937"><img alt="" src="data:image/png;base64,${a.icon}" style="width:100%;height:100%;object-fit:cover"></div>${a.label}`;
      d.onclick = () => { go(0, i); open_(a.label); };
      r0.append(d);
    });
    if (R === 0 && C >= apps.length) C = 0;
    paint();
  };
  const _open = window.open_;
  window.open_ = function (n) {
    if (R === 0 && PK[C]) Android.launch(PK[C]);
    else if (R === 1 && P) Android.settings(SA[C]);
    else if (R === 2 && NSA[C]) Android.settings(NSA[C]);
    _open(n);
  };
  window.onBack = function () { if (R === 1) { R = 2; C = P ? 1 : 0; paint(); } };
  window.refreshApps();
}

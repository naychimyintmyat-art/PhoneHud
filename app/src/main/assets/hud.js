const els = {
  battery: document.getElementById("battery"),
  network: document.getElementById("network"),
  bluetooth: document.getElementById("bluetooth"),
  speed: document.getElementById("speed")
};

function applyHudState(state = {}) {
  if (els.battery && typeof state.battery === "number") {
    els.battery.textContent = `${state.battery}%${state.charging ? " ⚡" : ""}`;
  }
  if (els.network && state.network) {
    els.network.textContent = state.wifiSsid
      ? `${state.network} · ${state.wifiSsid}`
      : state.network;
  }
  if (els.speed && typeof state.speedKbps === "number") {
    els.speed.textContent = state.speedKbps >= 1024
      ? `${(state.speedKbps / 1024).toFixed(1)} MB/s`
      : `${state.speedKbps} KB/s`;
  }
  if (els.bluetooth) {
    if (state.bluetoothDevice) {
      els.bluetooth.textContent = state.bluetoothDevice;
    } else if (typeof state.bluetoothConnected === "boolean") {
      els.bluetooth.textContent = state.bluetoothConnected ? "Connected" : "Off";
    }
  }
}

window.applyHudState = applyHudState;

async function pollTelemetry() {
  const params = new URLSearchParams(location.search);
  applyHudState({
    battery: params.get("battery") !== null ? Number(params.get("battery")) : undefined,
    charging: params.get("charging") === "1",
    network: params.get("net") || undefined,
    wifiSsid: params.get("ssid") || undefined,
    speedKbps: params.get("kbps") !== null ? Number(params.get("kbps")) : undefined,
    bluetoothDevice: params.get("bt") || undefined
  });

  if (navigator.getBattery) {
    try {
      const bat = await navigator.getBattery();
      applyHudState({
        battery: Math.round(bat.level * 100),
        charging: bat.charging
      });
    } catch (_) {}
  }

  const conn = navigator.connection || navigator.webkitConnection;
  applyHudState({
    network: !navigator.onLine
      ? "Offline"
      : (conn?.effectiveType ? conn.effectiveType.toUpperCase() : "Online")
  });
}

pollTelemetry();
setInterval(pollTelemetry, 3000);

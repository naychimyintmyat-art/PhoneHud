package com.phonehud

data class HudState(
    val batteryPercent: Int,
    val isCharging: Boolean = false,
    val networkLabel: String = "Offline",
    val wifiSsid: String? = null,
    val netSpeedKbps: Int = 0,
    val bluetoothConnected: Boolean = false,
    val bluetoothDevice: String? = null,
    val overlayVisible: Boolean = true
) {
    fun toJson(): String = """
        {
          "battery": $batteryPercent,
          "charging": $isCharging,
          "network": "$networkLabel",
          "wifiSsid": ${wifiSsid?.let { "\"$it\"" } ?: "null"},
          "speedKbps": $netSpeedKbps,
          "bluetoothConnected": $bluetoothConnected,
          "bluetoothDevice": ${bluetoothDevice?.let { "\"$it\"" } ?: "null"},
          "visible": $overlayVisible
        }
    """.trimIndent()
}

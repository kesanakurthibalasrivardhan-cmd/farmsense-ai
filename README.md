# 🌱 FarmSense — AI & IoT Smart Farming Platform

A hackathon-ready **Smart Farming** prototype that combines **real-time IoT soil telemetry**, **AI crop disease detection**, **automated drip irrigation**, and **live Mandi market prices** in one unified dashboard.

## 🚨 Problem Statement
Smallholder farmers lose **20–35% of their yield** due to:
1. Over- or under-irrigation (wasting water and damaging roots).
2. Late detection of crop diseases (e.g., Rice Leaf Blast, Early Blight).
3. Lack of real-time soil NPK & pH visibility.
4. No direct visibility into nearby Mandi market price trends.

## 💡 Solution: FarmSense
- **Live IoT Telemetry:** Monitors Soil Moisture, Temperature, pH, and NPK levels via ESP32 + LoRaWAN nodes.
- **Crop Disease AI:** Instant leaf-image diagnosis with confidence scores and organic/chemical treatment steps.
- **Smart Irrigation:** Automated drip-valve control that triggers when moisture drops below threshold, saving ~32% water.
- **Mandi Price Tracker:** Live crop prices across local mandis to help farmers sell at peak value.

## 🚀 How to Run
Zero setup required!
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox).
2. Click **"⚡ Simulate Sensor Spike"** in the top-right to demo low-moisture auto-irrigation alerts.
3. Navigate between **Soil & IoT Sensors**, **Crop Disease AI**, **Smart Irrigation**, and **Mandi Market Prices**.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3 (Modern Dark Agritech UI), Vanilla JavaScript + SVG Telemetry Charts
- **Hardware (Architecture):** ESP32, Capacitive Soil Moisture Sensor, NPK Sensor, Solenoid Drip Valve
- **AI/ML (Architecture):** MobileNetV2 / CNN for leaf disease classification

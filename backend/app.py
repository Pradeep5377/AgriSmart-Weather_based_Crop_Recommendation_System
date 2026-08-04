# backend/app.py
import os
import numpy as np
import serial
import json
import time
from flask import Flask, request, jsonify
from flask_cors import CORS

from utils.train_model import load_model, FEATURE_NAMES
from utils.weather_api import fetch_weather_by_city, fetch_weather_by_coords, parse_weather_json

app = Flask(__name__)
CORS(app)

try:
    ARDUINO = serial.Serial("COM16", 9600, timeout=1)
    time.sleep(2)
    print("Arduino connected on COM16")
except:
    ARDUINO = None
    print("Arduino not connected")

artifact = load_model()   # trains if needed
MODEL = artifact["model"]
FEATURES = artifact["feature_names"]  # ["n","p","k","ph","temp","humidity","rainfall"]

SOIL_BASE_VALUES = {
    "red": {"N": 30, "P": 30, "K": 50, "ph": 6.0},
    "black": {"N": 40, "P": 45, "K": 85, "ph": 7.0},
    "alluvial": {"N": 60, "P": 50, "K": 80, "ph": 6.5},
    "sandy": {"N": 20, "P": 20, "K": 30, "ph": 6.8},
    "laterite": {"N": 25, "P": 20, "K": 40, "ph": 5.5}
}
def read_arduino():
    if not ARDUINO:
        return None

    try:
        ARDUINO.reset_input_buffer()

        line = ARDUINO.readline().decode().strip()
        print("Arduino raw:", line)

        data = json.loads(line)
        return data

    except Exception as e:
        print("Arduino read error:", e)
        return None   
def calculate_npk(soil_type, moisture, humidity, rainfall):

    base = SOIL_BASE_VALUES.get(soil_type, SOIL_BASE_VALUES["red"])

    N = base["N"]
    P = base["P"]
    K = base["K"]
    ph = base["ph"]

    # Convert moisture (0-1023) → percentage
    moisture_percent = (1023 - moisture) / 1023 * 100

    # Nitrogen depends on moisture
    if moisture_percent < 30:
        N -= 5
    elif moisture_percent > 70:
        N += 5

    # Phosphorus depends on rainfall
    if rainfall > 100:
        P += 5
    elif rainfall < 20:
        P -= 3

    # Potassium depends on humidity
    if humidity > 70:
        K += 5
    elif humidity < 40:
        K -= 3

    # Small pH variation
    if rainfall > 150:
        ph -= 0.3

    return round(N,2), round(P,2), round(K,2), round(ph,2)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/sensor-data", methods=["POST"])
def sensor_data():

    data = request.get_json() or {}

    soil_type = data.get("soilType")
    city = data.get("city")

    if not soil_type or not city:
        return jsonify({"error": "soilType and city required"}), 400

    sensor = read_arduino()
    
    if not sensor:
        return jsonify({"error": "Arduino data unavailable"}), 500

    moisture = sensor.get("moisture")
    humidity_sensor = sensor.get("humidity")

    weather_json = fetch_weather_by_city(city)
    weather = parse_weather_json(weather_json)

    rainfall = weather["rainfall"]
    humidity_weather = weather["humidity"]

    humidity = (humidity_sensor + humidity_weather) / 2
    moisture_percent = round((1023 - moisture) / 1023 * 100, 2)
    N, P, K, ph = calculate_npk(
        soil_type,
        moisture,
        humidity,
        rainfall
    )
    print("Sensor:", sensor)
    print("Calculated NPK:", N, P, K, ph)

    return jsonify({
    "N": N,
    "P": P,
    "K": K,
    "ph": ph,
    "sensor": {
        "moisture": moisture_percent,
        "humidity": humidity_sensor,
        "temperature": sensor["temperature"]
    }
})

@app.route("/recommend", methods=["POST"])
def recommend():
    """
    JSON expected:
    {
      "city": "CityName"  OR "lat": 12.34, "lon": 78.90,
      "N": 50,
      "P": 30,
      "K": 20,
      "ph": 6.5    // optional
    }
    """
    data = request.get_json()
    if not data:
        return jsonify({"error": "Send JSON body"}), 400

    # parse soil nutrients
    try:
        N = float(data.get("N"))
        P = float(data.get("P"))
        K = float(data.get("K"))
    except Exception:
        return jsonify({"error": "N, P, K are required and must be numbers"}), 400

    ph = float(data.get("ph", 6.5))

    # fetch weather
    try:
        if data.get("city"):
            wj = fetch_weather_by_city(data.get("city"))
        elif data.get("lat") is not None and data.get("lon") is not None:
            wj = fetch_weather_by_coords(float(data.get("lat")), float(data.get("lon")))
        else:
            return jsonify({"error": "Provide 'city' or both 'lat' and 'lon'"}), 400
        w = parse_weather_json(wj)
    except Exception as e:
        return jsonify({"error": "Weather fetch failed", "details": str(e)}), 500

    # assemble features consistent with training
    feature_vector = np.array([[N, P, K, ph, w["temp"], w["humidity"], w["rainfall"]]])
    # predict probabilities
    try:
        probs = MODEL.predict_proba(feature_vector)[0]  # array matching MODEL.classes_
        classes = MODEL.classes_
        # get top 3
        order = np.argsort(probs)[::-1][:3]
        top = []
        for idx in order:
            top.append({"crop": str(classes[idx]), "confidence": float(round(probs[idx]*100, 2))})
    except Exception as e:
        return jsonify({"error": "Prediction failed", "details": str(e)}), 500

    response = {
        "input": {"N": N, "P": P, "K": K, "ph": ph, **w},
        "recommendation": {"best_crop": top[0]["crop"], "top": top}
    }
    return jsonify(response), 200

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True, use_reloader=False)
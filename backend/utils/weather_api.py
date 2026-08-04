# backend/utils/weather_api.py
import os
import requests

OWM_KEY = os.environ.get("OPENWEATHER_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

def _require_key():
    if not OWM_KEY:
        raise RuntimeError("OPENWEATHER_API_KEY environment variable not set. Get one from https://openweathermap.org/")

def fetch_weather_by_city(city: str):
    _require_key()
    params = {"q": city, "appid": OWM_KEY, "units": "metric"}
    r = requests.get(BASE_URL, params=params, timeout=10)
    r.raise_for_status()
    return r.json()

def fetch_weather_by_coords(lat: float, lon: float):
    _require_key()
    params = {"lat": lat, "lon": lon, "appid": OWM_KEY, "units": "metric"}
    r = requests.get(BASE_URL, params=params, timeout=10)
    r.raise_for_status()
    return r.json()

def parse_weather_json(j):
    # Return temp (°C), humidity (%), rainfall (mm last 1h)
    temp = j.get("main", {}).get("temp", None)
    humidity = j.get("main", {}).get("humidity", None)
    rainfall = 0.0
    if "rain" in j:
        rainfall = j["rain"].get("1h", j["rain"].get("3h", 0.0))
    return {"temp": float(temp) if temp is not None else 25.0,
            "humidity": float(humidity) if humidity is not None else 50.0,
            "rainfall": float(rainfall)}

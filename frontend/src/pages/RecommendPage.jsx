import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WeatherCard from "../components/WeatherCard";
import SensorCard from "../components/SensorCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import axios from "axios";
import { useTranslation } from "react-i18next";
import toast, { Toaster } from "react-hot-toast";
import cropGuidance from "../data/cropGuidance.json";

const RecommendPage = () => {
  const { t, i18n } = useTranslation();

  const [form, setForm] = useState({
    soilType: "",
    N: "",
    P: "",
    K: "",
    ph: "",
    city: "",
  });

  const [mode, setMode] = useState("manual");
  const [loading, setLoading] = useState(false);
  const [sensorLoading, setSensorLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [showGuidance, setShowGuidance] = useState(false);
  const [currentCrop, setCurrentCrop] = useState("");

  const API_BASE =
    import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000";

  // Soil defaults

  const [sensor, setSensor] = useState(null);
  const soilDefaults = {
    red: { N: 30, P: 30, K: 50, ph: 6.0 },
    black: { N: 40, P: 45, K: 85, ph: 7.0 },
    alluvial: { N: 60, P: 50, K: 80, ph: 6.5 },
    sandy: { N: 20, P: 20, K: 30, ph: 6.8 },
    laterite: { N: 25, P: 20, K: 40, ph: 5.5 },
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Fetch Sensor Data

const fetchSensorData = async () => {
  try {
    setSensorLoading(true);

    const res = await axios.post(`${API_BASE}/sensor-data`, {
      soilType: form.soilType,
      city: form.city
    });

    setForm(prev => ({
      ...prev,
      N: res.data.N,
      P: res.data.P,
      K: res.data.K,
      ph: res.data.ph
    }));
    setSensor(res.data.sensor);
    setMode("sensor");

    toast.success(t("sensorFetched"));

  } catch (err) {
    toast.error(t("sensorFailed"));
    console.error(err);
  } finally {
    setSensorLoading(false);
  }
};

  // Submit Recommendation
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setRecommendation(null);
    setWeather(null);

    try {
      const payload = {
        N: Number(form.N),
        P: Number(form.P),
        K: Number(form.K),
        ph: form.ph ? Number(form.ph) : 6.5,
      };

      if (form.city) payload.city = form.city;

      const res = await axios.post(`${API_BASE}/recommend`, payload);
      setWeather(res.data.input);

      const topTranslated = res.data.recommendation.top.map((item) => ({
        crop: t(`crops.${item.crop.toLowerCase()}`, item.crop),
        confidence: item.confidence,
        originalCrop: item.crop.toLowerCase(),
      }));

      const bestCropTranslated = t(
        `crops.${res.data.recommendation.best_crop.toLowerCase()}`,
        res.data.recommendation.best_crop
      );

      setRecommendation({
        top: topTranslated,
        best_crop: bestCropTranslated,
      });

      toast.success(t("recommendationFetched"));
    } catch (err) {
      toast.error(t("recommendationFailed"));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-green-50">
      <Navbar />
      <Toaster position="top-right" />

      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-10">
        {/* FORM SECTION */}
        <div className="bg-white shadow-xl rounded-2xl p-6 flex-1">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            🌱 AgriSmart
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Soil Type */}
            <select
              name="soilType"
              value={form.soilType}
              onChange={(e) => {
                const type = e.target.value;
                setForm({
                  ...form,
                  soilType: type,
                  ...(soilDefaults[type] || {}),
                });
              }}
              className="w-full border p-2 rounded"
            >
              <option value="">
                {t("form.selectSoil")}
              </option>
              <option value="red">{t("soil.red")}</option>
              <option value="black">{t("soil.black")}</option>
              <option value="alluvial">{t("soil.alluvial")}</option>
              <option value="sandy">{t("soil.sandy")}</option>
              <option value="laterite">{t("soil.laterite")}</option>
            </select>

            {/* Mode Toggle */}
            <div className="flex gap-6">
              <label>
                <input
                  type="radio"
                  checked={mode === "manual"}
                  onChange={() => setMode("manual")}
                />{" "}
                {t("manualMode")}
              </label>
              <label>
                <input
                  type="radio"
                  checked={mode === "sensor"}
                  onChange={() => setMode("sensor")}
                />{" "}
                {t("sensorMode")}
              </label>
            </div>

            {/* Inputs */}
            {["N", "P", "K", "ph", "city"].map((field) => (
              <input
                key={field}
                name={field}
                value={form[field]}
                onChange={handleChange}
                type={field !== "city" ? "number" : "text"}
                step={field === "ph" ? "0.1" : "1"}
                placeholder={t(`form.${field}`)}
                className="w-full border p-2 rounded"
                required
                disabled={mode === "sensor" && field !== "city"}
              />
            ))}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={fetchSensorData}
                disabled={sensorLoading}
                className="bg-yellow-400 text-green-900 px-4 py-2 rounded hover:bg-yellow-300 transition flex-1"
              >
                {sensorLoading
                  ? t("fetching")
                  : t("fetchSensorData")}
              </button>

              <button
                type="submit"
                disabled={loading}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition flex-1"
              >
                {loading
                  ? t("checking")
                  : t("getRecommendation")}
              </button>
            </div>
          </form>
        </div>

        {/* RESULT SECTION */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Change the grid container around line 175 to this: */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {weather && <WeatherCard weather={weather} />}
              {sensor && <SensorCard sensor={sensor} />}
          </div>

          {recommendation && (
            <div className="bg-white shadow-xl rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                {t("cropRecommendations")}
              </h2>

              <h3 className="text-lg font-semibold mb-4">
                {t("bestCrop")}: {recommendation.best_crop}
              </h3>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={recommendation.top}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="crop" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="confidence"
                    fill="#16a34a"
                    label={{ position: "top" }}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RecommendPage;
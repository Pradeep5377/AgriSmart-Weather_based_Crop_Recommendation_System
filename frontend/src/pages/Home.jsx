// src/pages/Home.jsx
import React from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-green-50">
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
          {t("soilCropRecommendation")}
        </h1>
        <p className="text-lg md:text-xl text-green-700 mb-8">
          {t("homecropRecommendations")}
        </p>
        <button
          onClick={() => navigate("/recommend")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-700 transition"
        >
          {t("getRecommendation")}
        </button>
      </main>

      <Footer />
    </div>
  );
}

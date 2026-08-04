// src/components/Navbar.jsx
import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ta" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="bg-green-600 text-white flex justify-between items-center px-6 py-4">
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">
          {t("navbar.home")}
        </Link>
        <Link to="/recommend" className="hover:underline">
          {t("navbar.recommend")}
        </Link>
      </div>
      <button
        onClick={toggleLanguage}
        className="bg-green-200 text-green-800 px-4 py-1 rounded hover:bg-green-100 transition"
      >
        {t("navbar.language")}
      </button>
    </nav>
  );
}

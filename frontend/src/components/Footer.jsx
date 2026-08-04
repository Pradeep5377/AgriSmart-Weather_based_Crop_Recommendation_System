// src/components/Footer.jsx
import React from "react";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-green-700 text-white text-center py-4 mt-auto">
      <p>{t("footer.text")}</p>
    </footer>
  );
}

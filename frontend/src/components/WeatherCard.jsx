import React from "react";
import { useTranslation } from "react-i18next";

const WeatherCard = ({ weather }) => {
  const { t } = useTranslation();
  if (!weather) return null;

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full h-full flex flex-col">
      <h2 className="text-xl font-bold text-blue-700 mb-6 flex items-center gap-2 border-b pb-2">
        ☁️ {t("weather.title")}
      </h2>

      <div className="grid grid-cols-3 gap-2 text-center mt-auto">
        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🌡️</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Temp</span>
          <span className="font-bold text-blue-800 text-sm mt-1">{weather.temp}°C</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">💧</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Humidity</span>
          <span className="font-bold text-blue-800 text-sm mt-1">{weather.humidity}%</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🌧️</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Rainfall</span>
          <span className="font-bold text-blue-800 text-sm mt-1">{weather.rainfall}mm</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
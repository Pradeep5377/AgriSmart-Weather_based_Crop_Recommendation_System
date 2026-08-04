import React from "react";
import { useTranslation } from "react-i18next";

const SensorCard = ({ sensor }) => {
  const { t } = useTranslation();
  if (!sensor) return null;

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full h-full flex flex-col">
      <h2 className="text-xl font-bold text-green-700 mb-6 flex items-center gap-2 border-b pb-2">
        🌱 {t("sensor.title")}
      </h2>

      <div className="grid grid-cols-3 gap-2 text-center mt-auto">
        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🌾</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Moisture</span>
          <span className="font-bold text-green-700 text-sm mt-1">{sensor.moisture}%</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">💧</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Humidity</span>
          <span className="font-bold text-green-700 text-sm mt-1">{sensor.humidity}%</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-2xl mb-1">🌡️</span>
          <span className="text-[10px] text-gray-500 uppercase font-bold leading-tight">Temp</span>
          <span className="font-bold text-green-700 text-sm mt-1">{sensor.temperature}°C</span>
        </div>
      </div>
    </div>
  );
};

export default SensorCard;
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";


export default function Recommendation({ recommendation }) {
  if (!recommendation) return null;

  const { best_crop, top } = recommendation;

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-green-700 mb-6">🌾 Crop Recommendations</h2>

      {/* Best Crop Highlight */}
      <div className="flex items-center mb-6 bg-green-100 p-4 rounded-lg shadow-md">
        <img
          src={CROP_IMAGES[best_crop.toLowerCase()] || "https://via.placeholder.com/100"}
          alt={best_crop}
          className="w-24 h-24 object-contain rounded-xl mr-4 border-2 border-green-600"
        />
        <div>
          <h3 className="text-xl font-bold text-green-800">Best Crop: {best_crop}</h3>
          <p className="text-green-700 mt-1">Confidence: {top[0].confidence}%</p>
        </div>
      </div>

      {/* Bar Chart */}
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={top}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="crop" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="confidence"
            fill="#16a34a"
            isAnimationActive={true}
            label={{ position: "top" }}
          >
            {top.map((entry) => (
              <Cell
                key={entry.crop}
                fill={entry.crop === best_crop ? "#22c55e" : "#a7f3d0"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

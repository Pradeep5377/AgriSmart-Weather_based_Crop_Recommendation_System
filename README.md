# 🌱 AgriSmart - Weather Based Crop Recommendation System

AgriSmart is an IoT-based crop recommendation system that helps farmers identify the most suitable crop based on soil parameters and real-time weather conditions. The system uses Arduino for sensor data acquisition through Serial Communication, integrates live weather information from the OpenWeather API, and employs a Machine Learning model to generate accurate crop recommendations.

## 🚀 Features

- 🌾 Predicts the best crop based on soil and weather conditions.
- 🌡️ Retrieves live weather data using the OpenWeather API.
- 🔌 Receives real-time sensor values through Serial Communication.
- 🤖 Machine Learning-based crop prediction.
- 🌐 User-friendly web interface.
- 📱 Responsive design for desktop and mobile devices.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML
- CSS
- JavaScript

### Backend
- Flask
- Python

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Joblib

### Hardware
- Arduino Uno
- Soil pH Sensor
- NPK Sensor
- Serial Communication

### APIs
- OpenWeather API

### Deployment
- Frontend: Vercel
- Backend: Render
- Version Control: GitHub

---

## ⚙️ System Architecture

```
Sensors
   │
   ▼
Arduino
   │
Serial Communication
   │
Flask Backend
   │
 ├── Read Sensor Data
 ├── Fetch Weather Data
 ├── Machine Learning Prediction
 │
 ▼
React Frontend
```

---

## 📂 Project Structure

```
AgriSmart/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── model/
│   ├── utils/
│   ├── app.py
│   ├── requirements.txt
│   └── ...
│
└── README.md
```

---

## 📊 Input Parameters

The prediction model uses:

- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Soil pH
- Temperature
- Humidity
- Rainfall

---

## 🔄 Working Process

1. Arduino collects sensor values.
2. Sensor data is sent to the Flask backend through Serial Communication.
3. The backend retrieves live weather information from the OpenWeather API.
4. Sensor and weather data are processed.
5. The trained Machine Learning model predicts the most suitable crop.
6. The prediction is displayed on the React web application.

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/AgriSmart.git
cd AgriSmart
```

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 Live Demo

Frontend:
```
https://your-vercel-url.vercel.app
```

Backend API:
```
https://your-render-url.onrender.com
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```
OPENWEATHER_API_KEY=YOUR_API_KEY
```

---

## 📷 Screenshots

Add screenshots of:

- Home Page
- Prediction Page
- Sensor Data
- Crop Recommendation

---

## 📖 Future Enhancements

- Support for multiple languages.
- Crop yield estimation.
- Fertilizer recommendation.
- Disease prediction.
- Historical prediction records.

---

## 👨‍💻 Author

**Pradeep T M**

GitHub: https://github.com/Pradeep5377

---


![Python](https://img.shields.io/badge/Python-3.11-blue)

![Flask](https://img.shields.io/badge/Flask-3.0-green)

![React](https://img.shields.io/badge/React-18-blue)

![Machine Learning](https://img.shields.io/badge/ML-Scikit--Learn-orange)

![Arduino](https://img.shields.io/badge/Arduino-Serial%20Communication-teal)

![License](https://img.shields.io/badge/License-MIT-success)
## 📜 License

This project is developed for educational and research purposes.

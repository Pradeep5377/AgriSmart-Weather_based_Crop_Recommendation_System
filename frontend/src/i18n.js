// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
    en: {
        translation: {
            N: "Nitrogen (N)",
            P: "Phosphorus (P)",
            K: "Potassium (K)",
            ph: "pH Value",
            city: "City",
            soilCropRecommendation: "🌱 AgriSmart - Smart Farming System",
            fetchSensorData: "Fetch Sensor Data",
            fetching: "Fetching...",
            getRecommendation: "Get Started",
            checking: "Checking...",
            recommendationFetched: "Recommendation fetched successfully!",
            recommendationFailed: "Recommendation failed!",
            sensorFetched: "Sensor data fetched successfully!",
            sensorFailed: "Failed to fetch sensor data",
            cropRecommendations: "🌾 Crop Recommendations",
            homecropRecommendations: "Get crop recommendations based on your soil nutrients and local weather conditions",
            bestCrop: "Best Crop",
            clickForInfo: "Click for guidance",
            navbar: { home: "Home", recommend: "Recommend", language: "தமிழ்" },
            footer: { text: "© 2025 AgriSmart. All rights reserved." },
            form: { N: "Nitrogen (N)", P: "Phosphorus (P)", K: "Potassium (K)", ph: "Soil pH", city: "City" },
            weather: { temp: "Temperature", humidity: "Humidity", rainfall: "Rainfall" },
            recommendation: { bestCrop: "Best Crop", confidence: "Confidence" },
            // Crop translation keys
            crops: {
                rice: "Rice",
                maize: "Maize",
                chickpea: "Chickpea",
                kidneybeans: "Kidney Beans",
                pigeonpeas: "Pigeon Peas",
                mothbeans: "Moth Beans",
                mungbean: "Mung Bean",
                blackgram: "Black Gram",
                lentil: "Lentil",
                pomegranate: "Pomegranate",
                banana: "Banana",
                mango: "Mango",
                grapes: "Grapes",
                watermelon: "Watermelon",
                apple: "Apple",
                orange: "Orange",
                papaya: "Papaya",
                coconut: "Coconut",
                cotton: "Cotton",
                jute: "Jute",
                coffee: "Coffee",
                tea: "Tea",
            },


            weather: {
                title: "Weather Info",
                temp: "Temperature",
                humidity: "Humidity",
                rainfall: "Rainfall",
            },
            sensor: {
  title: "Live Sensor Data",
  moisture: "Soil Moisture",
  humidity: "Humidity",
  temperature: "Temperature"
},

soil: {
  red: "Red Soil",
  black: "Black Soil",
  alluvial: "Alluvial Soil",
  sandy: "Sandy Soil",
  laterite: "Laterite Soil"
},

manualMode: "Manual Mode",
sensorMode: "Sensor Mode",

form: {
  selectSoil: "Select Soil Type"
}
        },
    },
    ta: {
        translation: {
            N: "நைட்ரஜன் (N)",
            P: "பாஸ்பரஸ் (P)",
            K: "பொட்டாசியம் (K)",
            ph: "pH மதிப்பு",
            city: "நகரம்",
            soilCropRecommendation: "🌱 AgriSmart - ஸ்மார்ட் வேளாண்மை அமைப்பு",
            fetchSensorData: "சென்சார் தரவு பெறவும்",
            fetching: "பெறும் நிலையில்...",
            getRecommendation: "பரிந்துரை பெறவும்",
            checking: "சோதனை中...",
            recommendationFetched: "பரிந்துரை வெற்றிகரமாக கிடைத்தது!",
            recommendationFailed: "பரிந்துரை தோல்வியுற்றது!",
            sensorFetched: "சென்சார் தரவு வெற்றிகரமாக கிடைத்தது!",
            sensorFailed: "சென்சார் தரவு பெற தோல்வி!",
            cropRecommendations: "🌾 பயிர் பரிந்துரைகள்",
            homecropRecommendations: "உங்கள் மண்ணின் ஊட்டச்சத்து மற்றும் உள்ளூர் வானிலை நிலைமைகளை அடிப்படையாகக் கொண்டு பயிர் பரிந்துரைகளைப் பெறுங்கள்.",
            bestCrop: "சிறந்த பயிர்",
            clickForInfo: "தகவலுக்கு கிளிக் செய்யவும்",
            navbar: { home: "முகப்பு", recommend: "பரிந்துரை", language: "English" },
            footer: { text: "© 2025 AgriSmart. அனைத்தும் உரிமைகள் பாதுகாக்கப்பட்டவை." },
            form: { N: "நைட்ரஜன் (N)", P: "பாஸ்பரஸ் (P)", K: "பொட்டாசியம் (K)", ph: "மண்ணின் பி.எச்", city: "நகரம்" },
            weather: {
                title: "வானிலை தகவல்",
                temp: "வெப்பநிலை",
                humidity: "ஈரப்பதம்",
                rainfall: "மழை",
            },
            recommendation: { bestCrop: "சிறந்த பயிர்", confidence: "நம்பிக்கை" },
            crops: {
                rice: "அரிசி",
                maize: "சோளம்",
                chickpea: "கொண்டைக்கடலை",
                kidneybeans: "மூத்திரைக்காய்",
                pigeonpeas: "துவரம் பருப்பு",
                mothbeans: "மொச்சைக்கடலை",
                mungbean: "பச்சைப்பயறு",
                blackgram: "உளுந்து",
                lentil: "மசூர்தானியம்",
                pomegranate: "மாதுளை",
                banana: "வாழைப்பழம்",
                mango: "மாம்பழம்",
                grapes: "திராட்சை",
                watermelon: "பனங்காய்",
                apple: "ஆப்பிள்",
                orange: "ஆரஞ்சு",
                papaya: "பப்பாளி",
                coconut: "தேங்காய்",
                cotton: "பஞ்சு",
                jute: "சணல்",
                coffee: "காப்பி",
                tea: "தேநீர்",
            },
            sensor: {
  title: "சென்சார் தகவல்",
  moisture: "மண் ஈரப்பதம்",
  humidity: "ஈரப்பதம்",
  temperature: "வெப்பநிலை"
},

soil: {
  red: "சிவப்பு மண்",
  black: "கருப்பு மண்",
  alluvial: "ஆல்லூவியல் மண்",
  sandy: "மணல் மண்",
  laterite: "லேட்டரைட் மண்"
},

manualMode: "கைமுறை",
sensorMode: "சென்சார் முறை",

form: {
  selectSoil: "மண் வகை தேர்வு"
}

        },
    },
};

i18n.use(initReactI18next).init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
        escapeValue: false, // react already safes from xss
    },
});

export default i18n;

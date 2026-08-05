import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Analytics } from "@vercel/analytics/react";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";
import RecommendPage from "./pages/RecommendPage";

export default function App() {
  return (
    <Router>
      {/* Toast container at top-level */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommend" element={<RecommendPage />} />
      </Routes>
      
      <Analytics />
    </Router>
  );
}

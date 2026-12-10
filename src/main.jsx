import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import PaidPage from "./PaidPage.jsx";
import LoginPage from "./LoginPage.jsx";
import KitchenPage from "./KitchenPage.jsx";
import AdminPage from "./AdminPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/tafel/:qrToken" element={<App />} />
        <Route path="/betaald" element={<PaidPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/keuken" element={<KitchenPage />} />
        <Route path="/beheer" element={<AdminPage />} />
        <Route path="*" element={<p>Scan de QR-code op je tafel</p>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

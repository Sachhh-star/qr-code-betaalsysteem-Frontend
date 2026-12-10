import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/tafel/:qrToken" element={<App />} />
        <Route path="*" element={<p>Scan de QR-code op je tafel</p>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
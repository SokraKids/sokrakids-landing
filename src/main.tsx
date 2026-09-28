import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import { PoliticaPrivacidad } from './pages/PoliticaPrivacidad';
import { CompromisoEticoVoz } from './pages/CompromisoEticoVoz';
import { TerminosServicio } from './pages/TerminosServicio';
import { SeguridadDatosCOPPA } from './pages/SeguridadDatosCOPPA';
import { GuiaPadres } from './pages/GuiaPadres';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Landing Page Principal */}
        <Route path="/" element={<App />} />

        {/* Páginas Legales y Pedagógicas Independientes */}
        <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/compromiso-voz" element={<CompromisoEticoVoz />} />
        <Route path="/terminos-servicio" element={<TerminosServicio />} />
        <Route path="/seguridad-coppa" element={<SeguridadDatosCOPPA />} />
        <Route path="/guia-padres" element={<GuiaPadres />} />

        {/* Redirecciones de alias amigables */}
        <Route path="/privacidad" element={<Navigate to="/politica-privacidad" replace />} />
        <Route path="/privacidad-infantil" element={<Navigate to="/politica-privacidad" replace />} />
        <Route path="/etica-voz" element={<Navigate to="/compromiso-voz" replace />} />
        <Route path="/terminos" element={<Navigate to="/terminos-servicio" replace />} />
        <Route path="/coppa" element={<Navigate to="/seguridad-coppa" replace />} />
        <Route path="/seguridad" element={<Navigate to="/seguridad-coppa" replace />} />
        <Route path="/guia-pdf" element={<Navigate to="/guia-padres" replace />} />

        {/* Fallback de 404 a Landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);

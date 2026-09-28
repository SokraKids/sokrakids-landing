import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import App from './App';
import { PoliticaPrivacidad } from './pages/PoliticaPrivacidad';
import { CompromisoEticoVoz } from './pages/CompromisoEticoVoz';
import { TerminosServicio } from './pages/TerminosServicio';
import { SeguridadDatosCOPPA } from './pages/SeguridadDatosCOPPA';
import { GuiaPadres } from './pages/GuiaPadres';
import { Metodologia } from './pages/Metodologia';
import { MetodoSocratico } from './pages/MetodoSocratico';
import { AndamiajeCognitivo } from './pages/AndamiajeCognitivo';
import { SimuladorVoz } from './pages/SimuladorVoz';
import { CurriculumEdades } from './pages/CurriculumEdades';
import { PizarraReactiva } from './pages/PizarraReactiva';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Landing Page Principal */}
        <Route path="/" element={<App />} />

        {/* Páginas Metodológicas y Pedagógicas */}
        <Route path="/metodologia" element={<Metodologia />} />
        <Route path="/metodo-socratico" element={<MetodoSocratico />} />
        <Route path="/andamiaje-cognitivo" element={<AndamiajeCognitivo />} />
        <Route path="/simulador-voz" element={<SimuladorVoz />} />
        <Route path="/curriculum-edades" element={<CurriculumEdades />} />
        <Route path="/pizarra-reactiva" element={<PizarraReactiva />} />

        {/* Páginas Legales y de Seguridad Independientes */}
        <Route path="/politica-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/compromiso-voz" element={<CompromisoEticoVoz />} />
        <Route path="/terminos-servicio" element={<TerminosServicio />} />
        <Route path="/seguridad-coppa" element={<SeguridadDatosCOPPA />} />
        <Route path="/guia-padres" element={<GuiaPadres />} />

        {/* Redirecciones y alias amigables */}
        <Route path="/metodo" element={<Navigate to="/metodo-socratico" replace />} />
        <Route path="/andamiaje" element={<Navigate to="/andamiaje-cognitivo" replace />} />
        <Route path="/simulador" element={<Navigate to="/simulador-voz" replace />} />
        <Route path="/curriculum" element={<Navigate to="/curriculum-edades" replace />} />
        <Route path="/edades" element={<Navigate to="/curriculum-edades" replace />} />
        <Route path="/pizarra" element={<Navigate to="/pizarra-reactiva" replace />} />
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

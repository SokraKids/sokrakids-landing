import React from 'react';
import { FloatingMathSymbols } from './components/FloatingMathSymbols';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DiagonalMarqueeSection } from './components/DiagonalMarqueeSection';
import { SocraticVsBotsComparison } from './components/SocraticVsBotsComparison';
import { InteractiveVoiceSimulator } from './components/InteractiveVoiceSimulator';
import { FourPillarsSection } from './components/FourPillarsSection';
import { ParentGapRadar } from './components/ParentGapRadar';
import { CurriculumRoadmap } from './components/CurriculumRoadmap';
import { SafetyBadges } from './components/SafetyBadges';
import { PricingAndWaitlist } from './components/PricingAndWaitlist';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen relative flex flex-col bg-[#F8F9FA] text-[#1E293B] selection:bg-[#FF8C42] selection:text-white">
      {/* Símbolos matemáticos flotantes en segundo plano acelerados por GPU */}
      <FloatingMathSymbols />

      {/* Barra de Navegación Sticky */}
      <Navbar />

      {/* Contenido Principal de la Landing Page */}
      <main className="flex-1 relative z-10">
        {/* 1. Hero Principal */}
        <HeroSection />

        {/* 2. Animación Diagonal de Flujo Socrático (Inspiración Wispr Flow) */}
        <DiagonalMarqueeSection />

        {/* 3. Comparativa: ¿Por qué Sócrates vence a los Bots Pasivos? */}
        <SocraticVsBotsComparison />

        {/* 4. Simulador Interactivo de Voz en Vivo */}
        <InteractiveVoiceSimulator />

        {/* 5. Los 4 Pilares de SokraKids */}
        <FourPillarsSection />

        {/* 6. Radar de Diagnóstico de Lagunas Conceptuales para Padres */}
        <ParentGapRadar />

        {/* 7. Currículum y Niveles por Edad */}
        <CurriculumRoadmap />

        {/* 8. Sellos de Seguridad Ética y Privacidad COPPA */}
        <SafetyBadges />

        {/* 9. Planes y Formulario de Acceso Prioritario con Confeti */}
        <PricingAndWaitlist />
      </main>

      {/* Pie de Página con Enlaces de Privacidad y Seguridad hacia Páginas Independientes */}
      <Footer />
    </div>
  );
};

export default App;

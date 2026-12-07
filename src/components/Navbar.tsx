import React, { useState } from 'react';
import { Menu, X, Sparkles, ExternalLink } from 'lucide-react';
import { SocratesHead } from './SocratesHead';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#F8F9FA]/90 border-b-2 border-[#D0DBE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo con la cabeza de Sócrates */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-12 h-12 flex items-center justify-center bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] group-hover:rotate-6 transition-transform overflow-hidden p-1">
            <SocratesHead size={38} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black font-quicksand tracking-tight text-[#2B5B84] leading-none">
              Sokra<span className="text-[#FF8C42]">Kids</span>
            </span>
            <span className="text-[11px] font-bold tracking-wide uppercase text-[#64748B]">
              Tutor Socrático por Voz
            </span>
          </div>
        </a>

        {/* Enlaces de Navegación de Escritorio */}
        <nav className="hidden md:flex items-center gap-7">
          <a href="#metodo" className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            ¿Por qué Socrático?
          </a>
          <a href="#demo" className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            Simulador de Voz
          </a>
          <a href="#pilares" className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            Los 4 Pilares
          </a>
          <a href="#curriculum" className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            Edades
          </a>
          <a href="#precios" className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            Planes
          </a>
          <a href={`${import.meta.env.BASE_URL}presentacion/`} className="font-bold text-[#1E293B] hover:text-[#2B5B84] text-[15px] transition-colors">
            Presentación
          </a>
        </nav>

        {/* Botones de Acción */}
        <div className="hidden sm:flex items-center gap-3">
          <a 
            href="#demo"
            className="crayon-btn-3d px-4 py-2 text-sm text-[#2B5B84]"
          >
            <Sparkles className="w-4 h-4 mr-1.5 text-[#FF8C42]" />
            Probar Demo
          </a>
          <a
            href="https://app.sokrakids.com"
            target="_blank"
            rel="noopener noreferrer"
            className="crayon-btn-primary px-4 py-2 text-sm"
          >
            Entrar al Aula
            <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-80" />
          </a>
        </div>

        {/* Botón hamburguesa móvil */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border-2 border-[#2B5B84] bg-white text-[#2B5B84] shadow-[0_2px_0_#1E3A56]"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 bg-[#F8F9FA] border-b-3 border-[#2B5B84] space-y-3">
          <a 
            href="#metodo" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            ¿Por qué Socrático?
          </a>
          <a 
            href="#demo" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            Simulador de Voz
          </a>
          <a 
            href="#pilares" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            Los 4 Pilares
          </a>
          <a 
            href="#curriculum" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            Edades
          </a>
          <a 
            href="#precios" 
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            Planes
          </a>
          <a 
            href={`${import.meta.env.BASE_URL}presentacion/`}
            className="block px-3 py-2 font-bold text-[#1E293B] hover:text-[#2B5B84] rounded-lg"
          >
            Presentación
          </a>
          <div className="pt-2 flex flex-col gap-2">
            <a 
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="crayon-mic-btn py-2.5 text-center text-sm"
            >
              🎙️ Probar Conversación por Voz
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

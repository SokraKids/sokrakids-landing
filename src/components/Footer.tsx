import React from 'react';
import { Heart, ShieldCheck } from 'lucide-react';
import { SokraMascot } from './SokraMascot';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E293B] text-white pt-16 pb-12 border-t-4 border-[#2B5B84] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#334155]">
          
          {/* Columna Marca */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56]">
                <SokraMascot size={38} mood="idle" />
              </div>
              <span className="text-3xl font-black font-quicksand tracking-tight text-white">
                Sokra<span className="text-[#FF8C42]">Kids</span>
              </span>
            </div>

            <p className="text-sm font-medium text-[#94A3B8] leading-relaxed max-w-sm mb-6">
              El tutor socrático de matemáticas por voz para niños. Aprender a pensar, no a copiar: andamiaje cognitivo que despierta el razonamiento y la perseverancia.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-[#E2E8F0] bg-[#334155] px-3 py-1.5 rounded-xl border border-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#38B000]" />
              <span>Conforme a COPPA · 100% Libre de Publicidad</span>
            </div>
          </div>

          {/* Columna Método */}
          <div>
            <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#FF8C42] mb-4">
              Metodología
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li><a href="#metodo" className="hover:text-white transition-colors">Método Socrático</a></li>
              <li><a href="#metodo" className="hover:text-white transition-colors">Andamiaje Cognitivo</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Simulador de Voz</a></li>
              <li><a href="#curriculum" className="hover:text-white transition-colors">Currículum por Edades</a></li>
              <li><a href="#pilares" className="hover:text-white transition-colors">Pizarra Reactiva</a></li>
            </ul>
          </div>

          {/* Columna Para Familias y Colegios */}
          <div>
            <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#38B000] mb-4">
              Educadores & Hogar
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li><a href="#precios" className="hover:text-white transition-colors">Planes para Familias</a></li>
              <li><a href="#precios" className="hover:text-white transition-colors">SokraKids en el Aula</a></li>
              <li><a href="#pilares" className="hover:text-white transition-colors">Radar de Lagunas Conceptuales</a></li>
              <li><a href="#waitlist" className="hover:text-white transition-colors">Acceso Prioritario</a></li>
              <li><a href="mailto:hola@sokrakids.com" className="hover:text-white transition-colors">Contacto para Colegios</a></li>
            </ul>
          </div>

          {/* Columna Legal y Seguridad */}
          <div>
            <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#38B000] mb-4">
              Privacidad y Seguridad
            </h4>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidad Infantil</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Compromiso Ético de Voz</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Términos de Servicio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguridad de Datos COPPA</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guía para Padres (PDF)</a></li>
            </ul>
          </div>

        </div>

        {/* Fila Inferior de Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-[#64748B] gap-4">
          <p>© 2026 SokraKids. Todos los derechos reservados.</p>
          <div className="flex items-center gap-1.5 text-[#94A3B8]">
            <span>Diseñado con pasión pedagógica</span>
            <Heart className="w-3.5 h-3.5 text-[#FF8C42] fill-current" />
            <span>para que ningún niño tema a las matemáticas.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, EyeOff, Award, ArrowUpRight } from 'lucide-react';

export const SafetyBadges: React.FC = () => {
  return (
    <section className="py-14 bg-[#F8F9FA] border-b-2 border-[#D0DBE5] relative z-10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <span className="text-xs font-black uppercase tracking-wider text-[#2B5B84] bg-[#EAF0F6] px-3.5 py-1.5 rounded-full border border-[#2B5B84]">
            Seguridad y Ética Infantil en IA
          </span>
          <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mt-2">
            La privacidad de tus hijos es un principio no negociable
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#64748B] mt-1 max-w-xl mx-auto">
            Haz clic en cualquiera de nuestras garantías para consultar la regulación legal y los protocolos técnicos completos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Tarjeta COPPA */}
          <Link
            to="/seguridad-coppa"
            className="p-5 bg-white hover:bg-[#F8FAFC] border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_5px_0_#1E3A56] hover:-translate-y-0.5 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
          >
            <div className="p-2.5 bg-[#EAF0F6] text-[#2B5B84] rounded-xl border border-[#2B5B84] shrink-0 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#2B5B84] transition-colors">
                  Conforme a COPPA y RGPD
                </h4>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Cumplimiento riguroso de normativas internacionales de protección a menores.
              </p>
            </div>
          </Link>

          {/* Tarjeta Cero Entrenamiento Público */}
          <Link
            to="/compromiso-voz"
            className="p-5 bg-white hover:bg-[#FFF8F4] border-2 border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#E06F26] hover:shadow-[0_5px_0_#E06F26] hover:-translate-y-0.5 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
          >
            <div className="p-2.5 bg-[#FFF3EB] text-[#FF8C42] rounded-xl border border-[#FF8C42] shrink-0 group-hover:scale-105 transition-transform">
              <EyeOff className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#FF8C42] transition-colors">
                  Cero Entrenamiento Público
                </h4>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                La voz de los menores se procesa en tiempo real y no se usa para alimentar modelos externos.
              </p>
            </div>
          </Link>

          {/* Tarjeta 100% Libre de Anuncios */}
          <Link
            to="/politica-privacidad"
            className="p-5 bg-white hover:bg-[#F3FAF0] border-2 border-[#38B000] rounded-2xl shadow-[0_3px_0_#2D8C00] hover:shadow-[0_5px_0_#2D8C00] hover:-translate-y-0.5 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
          >
            <div className="p-2.5 bg-[#EBF8E6] text-[#38B000] rounded-xl border border-[#38B000] shrink-0 group-hover:scale-105 transition-transform">
              <Lock className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#38B000] transition-colors">
                  100% Libre de Anuncios
                </h4>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Sin distracciones comerciales, patrocinadores ni compras ocultas dentro del aula.
              </p>
            </div>
          </Link>

          {/* Tarjeta Supervisión Docente */}
          <Link
            to="/guia-padres"
            className="p-5 bg-white hover:bg-[#F8FAFC] border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_5px_0_#1E3A56] hover:-translate-y-0.5 transition-all text-left flex items-start gap-3.5 group cursor-pointer"
          >
            <div className="p-2.5 bg-[#EAF0F6] text-[#2B5B84] rounded-xl border border-[#2B5B84] shrink-0 group-hover:scale-105 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#2B5B84] transition-colors">
                  Guía Docente & Familias
                </h4>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Manual pedagógico completo con pautas de andamiaje y mentalidad de crecimiento.
              </p>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
};

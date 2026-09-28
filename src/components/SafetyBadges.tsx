import React from 'react';
import { Shield, Lock, EyeOff, Award } from 'lucide-react';

export const SafetyBadges: React.FC = () => {
  return (
    <section className="py-14 bg-[#F8F9FA] border-b-2 border-[#D0DBE5] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <span className="text-xs font-black uppercase tracking-wider text-[#2B5B84] bg-[#EAF0F6] px-3.5 py-1.5 rounded-full border border-[#2B5B84]">
            Seguridad y Ética Infantil en IA
          </span>
          <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mt-2">
            La privacidad de tus hijos es un principio no negociable
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-5 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] flex items-start gap-3.5">
            <div className="p-2.5 bg-[#EAF0F6] text-[#2B5B84] rounded-xl border border-[#2B5B84] shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Conforme a COPPA y RGPD</h4>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Cumplimiento riguroso de normativas internacionales de protección a menores.
              </p>
            </div>
          </div>

          <div className="p-5 bg-white border-2 border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#E06F26] flex items-start gap-3.5">
            <div className="p-2.5 bg-[#FFF3EB] text-[#FF8C42] rounded-xl border border-[#FF8C42] shrink-0">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Cero Entrenamiento Público</h4>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                La voz de los menores se procesa en tiempo real y no se usa para alimentar modelos externos.
              </p>
            </div>
          </div>

          <div className="p-5 bg-white border-2 border-[#38B000] rounded-2xl shadow-[0_3px_0_#2D8C00] flex items-start gap-3.5">
            <div className="p-2.5 bg-[#EBF8E6] text-[#38B000] rounded-xl border border-[#38B000] shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">100% Libre de Anuncios</h4>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Sin distracciones comerciales, patrocinadores ni compras ocultas dentro del aula.
              </p>
            </div>
          </div>

          <div className="p-5 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] flex items-start gap-3.5">
            <div className="p-2.5 bg-[#EAF0F6] text-[#2B5B84] rounded-xl border border-[#2B5B84] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Supervisión Docente</h4>
              <p className="text-xs font-medium text-[#64748B] mt-1 leading-snug">
                Diseñado junto a profesores de matemáticas y pedagogos cognitivos.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

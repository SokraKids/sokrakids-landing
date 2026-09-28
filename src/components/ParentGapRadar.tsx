import React from 'react';
import { Target, CheckCircle2, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';

export const ParentGapRadar: React.FC = () => {
  return (
    <section className="py-20 relative z-10 bg-[#FFFFFF]/70 border-b-2 border-[#D0DBE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Columna Izquierda: Explicación para Padres */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-full shadow-[0_2px_0_#E06F26] mb-4">
              <Target className="w-4 h-4 text-[#FF8C42]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#E06F26]">
                Claridad Absoluta para Familias
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-5">
              Sin notas engañosas: conoce las lagunas exactas de tu hijo
            </h2>

            <p className="text-base sm:text-lg font-medium text-[#475569] leading-relaxed mb-6">
              Cuando un estudiante saca una mala nota en matemáticas, casi nunca es por falta de inteligencia; suele deberse a un pequeño eslabón conceptual no asimilado hace tres temas.
            </p>

            <p className="text-base sm:text-lg font-medium text-[#475569] leading-relaxed mb-8">
              SokraKids genera un mapa dinámico de competencias que te indica exactamente dónde se atasca (por ejemplo: <em>"confunde la regla de los signos en divisiones"</em>) y diseña micro-sesiones adaptativas para subsanarlo antes de la evaluación escolar.
            </p>

            <div className="flex items-center gap-4">
              <a 
                href="#demo"
                className="crayon-btn-3d px-6 py-3 text-sm flex items-center gap-2"
              >
                <span>Probar Diagnóstico Socrático</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Columna Derecha: Tarjeta de Muestra del Dashboard */}
          <div className="lg:col-span-6">
            <div className="crayon-card p-6 sm:p-8 bg-white relative">
              <div className="washi-tape washi-tape-green">
                Informe Diagnóstico Semanal
              </div>

              {/* Encabezado del Alumno */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#D0DBE5]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF3EB] border-2 border-[#FF8C42] flex items-center justify-center font-black text-lg text-[#E06F26]">
                    👦
                  </div>
                  <div>
                    <h4 className="text-lg font-black font-quicksand text-[#1E293B]">
                      Martín · 6º de Primaria
                    </h4>
                    <span className="text-xs font-bold text-[#64748B]">3 sesiones socráticas esta semana</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#38B000] font-black text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+24%</span>
                  </div>
                  <span className="text-[11px] font-bold text-[#64748B]">Autonomía deductiva</span>
                </div>
              </div>

              {/* Barras de Dominio Conceptual */}
              <div className="space-y-4 mb-6">
                
                {/* Concepto 1: Dominado */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center gap-1.5 text-[#1E293B]">
                      <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
                      Ecuaciones de 1º grado simples
                    </span>
                    <span className="text-[#38B000] font-black">94% Dominado</span>
                  </div>
                  <div className="w-full h-3 bg-[#EAF0F6] rounded-full overflow-hidden border border-[#D0DBE5]">
                    <div className="h-full bg-[#38B000] rounded-full" style={{ width: '94%' }} />
                  </div>
                </div>

                {/* Concepto 2: En Progreso */}
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center gap-1.5 text-[#1E293B]">
                      <CheckCircle2 className="w-4 h-4 text-[#FF8C42]" />
                      Fracciones con distinto denominador
                    </span>
                    <span className="text-[#FF8C42] font-black">76% En Progreso</span>
                  </div>
                  <div className="w-full h-3 bg-[#EAF0F6] rounded-full overflow-hidden border border-[#D0DBE5]">
                    <div className="h-full bg-[#FF8C42] rounded-full" style={{ width: '76%' }} />
                  </div>
                </div>

                {/* Concepto 3: Laguna Detectada */}
                <div className="p-3.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-2xl">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="flex items-center gap-1.5 text-[#E06F26]">
                      <AlertCircle className="w-4 h-4 text-[#E06F26]" />
                      Laguna detectada: Signo negativo al despejar
                    </span>
                    <span className="text-[#E06F26] font-black">42% Necesita Refuerzo</span>
                  </div>
                  <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-[#FF8C42]/50 mb-2">
                    <div className="h-full bg-[#E06F26] rounded-full" style={{ width: '42%' }} />
                  </div>
                  <p className="text-[12px] font-bold text-[#1E3A56] leading-tight">
                    💡 <strong>Plan de Sokra:</strong> Diseñadas 2 micro-sesiones con balanzas interactivas para reforzar por qué multiplicar por -1 cambia el signo.
                  </p>
                </div>

              </div>

              {/* Pie de la tarjeta */}
              <div className="p-3 bg-[#F8F9FA] border-2 border-[#D0DBE5] rounded-xl flex items-center justify-between text-xs font-bold text-[#64748B]">
                <span>Paciencia y persistencia del alumno:</span>
                <span className="text-[#2B5B84] font-black text-sm">⭐ 9.2 / 10</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

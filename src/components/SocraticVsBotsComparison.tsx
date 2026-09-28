import React from 'react';
import { XCircle, CheckCircle2, AlertTriangle, Lightbulb, Zap, Brain } from 'lucide-react';

export const SocraticVsBotsComparison: React.FC = () => {
  return (
    <section id="metodo" className="py-20 relative z-10 bg-[#FFFFFF]/70 border-y-2 border-[#D0DBE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EBF8E6] border-2 border-[#38B000] rounded-full shadow-[0_2px_0_#2D8C00] mb-4">
            <Brain className="w-4 h-4 text-[#38B000]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#2D8C00]">
              El Dilema Educativo de la IA
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            ¿Por qué un bot que da respuestas arruina el aprendizaje?
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B]">
            El cerebro de un niño solo aprende cuando realiza el esfuerzo cognitivo de conectar conceptos. Descubre la diferencia entre la resolución pasiva y el andamiaje socrático.
          </p>
        </div>

        {/* Grid Comparativa Frente a Frente */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Tarjeta Negativa: ChatGPT / PhotoMath / Escaneo Pasivo */}
          <div className="crayon-card p-6 sm:p-8 bg-[#FFF8F8] border-[#E06F26]/70 relative flex flex-col justify-between">
            <div className="absolute -top-3 left-6 bg-[#E06F26] text-white text-xs font-black px-3 py-1 rounded-lg uppercase tracking-wider border-2 border-[#1E3A56] shadow-[0_2px_0_#1E3A56]">
              Solucionadores Pasivos (ChatGPT / Apps)
            </div>

            <div className="pt-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#FFEAEA] border-2 border-[#E06F26] flex items-center justify-center text-[#E06F26]">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black font-quicksand text-[#1E293B]">
                    El Espejismo de la Respuesta Fácil
                  </h3>
                  <span className="text-xs font-bold text-[#E06F26]">Copia mecánica sin asimilación</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm font-semibold text-[#475569]">
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#E06F26] shrink-0 mt-0.5" />
                  <span><strong>Entrega la solución instantánea:</strong> El alumno no experimenta la perseverancia ante la duda ni la deducción lógica.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#E06F26] shrink-0 mt-0.5" />
                  <span><strong>Falsa sensación de dominio:</strong> El niño cree que "ya lo sabe" porque vio la fórmula resuelta, pero no puede reproducirla solo.</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#E06F26] shrink-0 mt-0.5" />
                  <span><strong>Bloqueo en el examen presencial:</strong> En el colegio no hay pantalla; ante la primera variante del ejercicio, el alumno se frustra.</span>
                </li>
              </ul>
            </div>

            {/* Métrica de Retención */}
            <div className="mt-8 p-4 bg-white border-2 border-[#E06F26]/40 rounded-2xl text-center">
              <div className="text-3xl font-black font-quicksand text-[#E06F26]">
                ~28%
              </div>
              <div className="text-xs font-bold text-[#64748B]">
                Retención conceptual a las 48 horas
              </div>
            </div>
          </div>

          {/* Tarjeta Positiva: SokraKids Método Socrático */}
          <div className="crayon-card p-6 sm:p-8 bg-[#F4FBF1] border-[#38B000] relative flex flex-col justify-between shadow-[0_6px_0_#2D8C00]">
            <div className="absolute -top-3 left-6 bg-[#38B000] text-white text-xs font-black px-3 py-1 rounded-lg uppercase tracking-wider border-2 border-[#1E3A56] shadow-[0_2px_0_#1E3A56]">
              SokraKids (Método Socrático por Voz)
            </div>

            <div className="pt-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#EBF8E6] border-2 border-[#38B000] flex items-center justify-center text-[#38B000]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black font-quicksand text-[#1E293B]">
                    Andamiaje Cognitivo Activo
                  </h3>
                  <span className="text-xs font-bold text-[#38B000]">Descubrimiento guiado por la voz</span>
                </div>
              </div>

              <ul className="space-y-4 text-sm font-semibold text-[#475569]">
                <li className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
                  <span><strong>Guardrails estrictos anti-spoilers:</strong> El sistema tiene prohibido regalar respuestas; descompone cada problema en micro-pasos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
                  <span><strong>Verbalizar activa la deducción:</strong> Explicar el razonamiento en voz alta consolida las rutas neuronales de la lógica.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
                  <span><strong>Autonomía probada en el aula:</strong> El estudiante interioriza el método de análisis y lo aplica con seguridad en cualquier examen.</span>
                </li>
              </ul>
            </div>

            {/* Métrica de Retención */}
            <div className="mt-8 p-4 bg-white border-2 border-[#38B000] rounded-2xl text-center shadow-[0_3px_0_#2D8C00]">
              <div className="text-3xl font-black font-quicksand text-[#38B000]">
                89%
              </div>
              <div className="text-xs font-bold text-[#1E293B]">
                Retención y transferencia autónoma en evaluaciones
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

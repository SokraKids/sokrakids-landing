import React from 'react';
import { Mic, ShieldCheck, PenTool, BarChart3, Sparkles } from 'lucide-react';

interface Pillar {
  icon: React.ReactNode;
  tag: string;
  title: string;
  description: string;
  highlight: string;
  badgeColor: string;
}

const PILLARS: Pillar[] = [
  {
    icon: <Mic className="w-7 h-7 text-[#FF8C42]" />,
    tag: 'Pipeline de Audio en Tiempo Real',
    title: 'Interacción 100% por Voz',
    description: 'Eliminamos el teclado para que el niño no pierda tiempo escribiendo símbolos complejos. Verbalizar los razonamientos matemáticos despierta la fluidez cognitiva espontánea.',
    highlight: 'STT neuronal de baja latencia adaptado a la voz infantil',
    badgeColor: 'bg-[#FFF3EB] text-[#E06F26] border-[#FF8C42]',
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-[#2B5B84]" />,
    tag: 'Restricción Estricta Anti-Soluciones',
    title: 'Guardrails Pedagógicos',
    description: 'Nuestra arquitectura agéntica prohíbe de forma inviolable resolver el problema o regalar la respuesta. Cada respuesta de Sokra descompone el bloqueo en una pregunta más sencilla.',
    highlight: 'Cero respuestas trampa: andamiaje deductivo paso a paso',
    badgeColor: 'bg-[#EAF0F6] text-[#2B5B84] border-[#2B5B84]',
  },
  {
    icon: <PenTool className="w-7 h-7 text-[#38B000]" />,
    tag: 'KaTeX + Animaciones Reactivas',
    title: 'Pizarra Matemática Viva',
    description: 'A medida que el niño habla, la pizarra matemática transforma visualmente los términos algebraicos, resaltando constantes, fracciones y balanzas en perfecto sincronismo con el diálogo.',
    highlight: 'Visualización clara de transformaciones algebraicas',
    badgeColor: 'bg-[#EBF8E6] text-[#2D8C00] border-[#38B000]',
  },
  {
    icon: <BarChart3 className="w-7 h-7 text-[#FF8C42]" />,
    tag: 'Radar de Lagunas Conceptuales',
    title: 'Informes Claros para Padres',
    description: 'Olvídate de saber solo si sacó un 7 o un 4. SokraKids analiza semánticamente los errores típicos del alumno para decirte con precisión quirúrgica qué concepto concreto necesita reforzar.',
    highlight: 'Búsqueda semántica de patrones de error (pgvector RAG)',
    badgeColor: 'bg-[#FFF3EB] text-[#E06F26] border-[#FF8C42]',
  },
];

export const FourPillarsSection: React.FC = () => {
  return (
    <section id="pilares" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera de la sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-full shadow-[0_2px_0_#1E3A56] mb-4">
            <Sparkles className="w-4 h-4 text-[#2B5B84]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#2B5B84]">
              Arquitectura Pedagógica
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            Los 4 Pilares que hacen único a SokraKids
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B]">
            Tecnología de frontera diseñada para guiar el pensamiento infantil, respetando su ritmo y cuidando su desarrollo cognitivo.
          </p>
        </div>

        {/* Grid de 4 Pilares con estilo Crayon */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((p, idx) => (
            <div 
              key={idx}
              className="crayon-card p-7 sm:p-8 flex flex-col justify-between hover:translate-y-[-3px] transition-all bg-white"
            >
              <div>
                {/* Header de la tarjeta */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-[#F8F9FA] border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56]">
                    {p.icon}
                  </div>
                  <span className={`text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border-2 ${p.badgeColor}`}>
                    {p.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-3">
                  {p.title}
                </h3>

                <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed mb-6">
                  {p.description}
                </p>
              </div>

              {/* Detalle destacado inferior */}
              <div className="pt-4 border-t-2 border-[#D0DBE5] flex items-center gap-2 text-xs font-extrabold text-[#2B5B84]">
                <span className="w-2 h-2 rounded-full bg-[#FF8C42]" />
                <span>{p.highlight}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

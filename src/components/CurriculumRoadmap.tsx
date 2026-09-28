import React, { useState } from 'react';
import { BookOpen, Check, Sparkles } from 'lucide-react';

interface GradeLevel {
  id: string;
  name: string;
  age: string;
  badge: string;
  description: string;
  topics: string[];
}

const LEVELS: GradeLevel[] = [
  {
    id: 'early',
    name: 'Primaria Inicial',
    age: '6 - 8 Años (1º y 2º)',
    badge: 'Desarrollo de Sentido Numérico',
    description: 'Construye las bases de la intuición numérica sin memorizaciones forzadas.',
    topics: [
      'Descomposición de números en decenas y centenas',
      'Sumas y restas con llevada mediante bloques lógicos',
      'Geometría intuitiva de figuras y simetrías',
      'Resolución de problemas con objetos cotidianos',
    ],
  },
  {
    id: 'mid',
    name: 'Primaria Media',
    age: '9 - 10 Años (3º y 4º)',
    badge: 'Razonamiento Multiplicativo',
    description: 'Comprende el significado de la multiplicación y la división antes de aplicar algoritmos.',
    topics: [
      'Multiplicación con matrices visuales y áreas',
      'Divisiones entendidas como repartos equitativos',
      'Introducción a las fracciones con modelos de pizza',
      'Perímetro de polígonos y lectura de gráficos',
    ],
  },
  {
    id: 'upper',
    name: 'Primaria Superior y ESO',
    age: '11 - 14 Años (5º a 2º ESO)',
    badge: 'Pensamiento Algebraico y Deductivo',
    description: 'El puente crítico de la aritmética al álgebra: preparación exhaustiva para evaluaciones.',
    topics: [
      'Ecuaciones de 1º grado modeladas como balanzas',
      'Números negativos y recta numérica intuitiva',
      'Operaciones con fracciones de distinto denominador',
      'Porcentajes, proporcionalidad directa y teorema de Pitágoras',
    ],
  },
];

export const CurriculumRoadmap: React.FC = () => {
  const [selectedLevelId, setSelectedLevelId] = useState('upper');
  const activeLevel = LEVELS.find(l => l.id === selectedLevelId) || LEVELS[0];

  return (
    <section id="curriculum" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-full shadow-[0_2px_0_#1E3A56] mb-4">
            <BookOpen className="w-4 h-4 text-[#2B5B84]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#2B5B84]">
              Itinerario Adaptado por Edades
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            Diseñado para acompañar cada etapa matemática
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B]">
            El método socrático de Sokra se adapta al nivel de abstracción del niño, desde los primeros juegos de conteo hasta las ecuaciones de secundaria.
          </p>
        </div>

        {/* Pestañas de Selección de Nivel */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10">
          {LEVELS.map(lvl => (
            <button
              key={lvl.id}
              onClick={() => setSelectedLevelId(lvl.id)}
              className={`px-5 py-3 rounded-2xl border-3 text-sm sm:text-base font-extrabold font-quicksand transition-all ${
                selectedLevelId === lvl.id
                  ? 'bg-[#2B5B84] text-white border-[#1E3A56] shadow-[0_4px_0_#14283C] -translate-y-1'
                  : 'bg-white text-[#2B5B84] border-[#2B5B84] shadow-[0_3px_0_#1E3A56] hover:bg-[#F0F6FA]'
              }`}
            >
              <span>{lvl.name}</span>
              <span className="block text-xs font-bold opacity-80 mt-0.5">({lvl.age})</span>
            </button>
          ))}
        </div>

        {/* Tarjeta del Nivel Seleccionado */}
        <div className="crayon-card max-w-3xl mx-auto p-7 sm:p-10 relative bg-white">
          <div className="washi-tape">
            {activeLevel.badge}
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B]">
                {activeLevel.name}
              </h3>
              <span className="text-xs font-black bg-[#FFF3EB] text-[#E06F26] px-3 py-1 rounded-xl border border-[#FF8C42]">
                {activeLevel.age}
              </span>
            </div>

            <p className="text-base font-medium text-[#475569] mb-8">
              {activeLevel.description}
            </p>

            {/* Lista de temas clave */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeLevel.topics.map((t, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 bg-[#F8F9FA] border-2 border-[#D0DBE5] rounded-xl flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-[#EBF8E6] border border-[#38B000] text-[#38B000] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#1E293B] leading-tight">
                    {t}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t-2 border-[#D0DBE5] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#64748B]">
                <Sparkles className="w-4 h-4 text-[#FF8C42]" />
                <span>Simulador de exámenes adaptativo incluido en todos los niveles</span>
              </div>
              <a 
                href="#demo"
                className="text-xs font-black text-[#2B5B84] hover:underline"
              >
                Probar ejercicio de este nivel →
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

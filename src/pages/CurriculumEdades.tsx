import React, { useState } from 'react';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Check, 
  TrendingUp
} from 'lucide-react';

interface Stage {
  id: string;
  name: string;
  age: string;
  badge: string;
  focus: string;
  competencies: string[];
  sampleQuestion: string;
}

const STAGES: Stage[] = [
  {
    id: 'etapa-1',
    name: 'Primaria Inicial (1º y 2º)',
    age: '6 a 8 Años',
    badge: 'Sentido Numérico & Manipulación',
    focus: 'Desarrollar la intuición de la cantidad sin recurrir a la memorización mecánica de tablas.',
    competencies: [
      'Descomposición de números en decenas y unidades con bloques lógicos',
      'Sumas y restas con llevada entendidas como agrupaciones físicas',
      'Geometría intuitiva: simetrías, figuras planas y orientación espacial',
      'Resolución de problemas cotidianos basados en juguetes y objetos reales'
    ],
    sampleQuestion: '"Si tienes 8 canicas y quieres formar una bolsa de 10... ¿cuántas canicas te faltan para completar la decena?"'
  },
  {
    id: 'etapa-2',
    name: 'Primaria Media (3º y 4º)',
    age: '9 a 10 Años',
    badge: 'Multiplicación & Fracciones Intuitivas',
    focus: 'Comprender que multiplicar es calcular áreas rectangulares y que dividir es repartir en partes iguales.',
    competencies: [
      'Multiplicación visual mediante matrices de puntos y modelos de cuadrícula',
      'Divisiones con resto interpretadas como repartos justos',
      'Introducción a las fracciones con modelos circulares (porciones de pizza)',
      'Cálculo de perímetros, lectura de gráficos de barras y tablas de datos'
    ],
    sampleQuestion: '"Si una tableta de chocolate tiene 3 filas y en cada fila hay 4 onzas... ¿cuántas onzas hay antes de contarlas una a una?"'
  },
  {
    id: 'etapa-3',
    name: 'Primaria Superior (5º y 6º)',
    age: '11 a 12 Años',
    badge: 'Puente al Álgebra & Balanzas',
    focus: 'La transición crítica de la aritmética concreta al pensamiento algebraico abstracto.',
    competencies: [
      'Ecuaciones de primer grado modeladas como balanzas equilibradas',
      'Suma y resta de fracciones con distinto denominador mediante modelos visuales',
      'Números decimales, porcentajes y proporcionalidad directa en la vida real',
      'Áreas de triángulos y polígonos regulares deduciendo sus fórmulas'
    ],
    sampleQuestion: '"Si 2 cajas iguales y 4 monedas pesan lo mismo que 12 monedas... ¿qué tenemos que quitar en ambos lados para dejar las cajas solas?"'
  },
  {
    id: 'etapa-4',
    name: 'Secundaria Obligatoria (1º y 2º ESO)',
    age: '13 a 14 Años',
    badge: 'Rigor Lógico & Geometría Formal',
    focus: 'Preparación sólida para evaluaciones escolares de secundaria y consolidación del razonamiento abstracto.',
    competencies: [
      'Ecuaciones lineales complejas con paréntesis y denominadores algebraicos',
      'Regla de los signos y recta numérica de números enteros negativos',
      'Potencias de exponente entero y raíces cuadradas exactas y estimadas',
      'Teorema de Pitágoras aplicado a situaciones geométricas reales'
    ],
    sampleQuestion: '"¿Por qué al multiplicar dos números negativos el resultado es positivo? Imagina un vídeo retrocediendo hacia atrás en el tiempo..."'
  }
];

const TOC: TocItem[] = [
  { id: 'filosofia-itinerario', title: 'Filosofía del Itinerario: De lo Concreto a lo Abstracto' },
  { id: 'etapas-interactivas', title: 'Las 4 Etapas del Currículum SokraKids' },
  { id: 'alineacion-lomloe', title: 'Alineación con el Currículo Oficial (LOMLOE y PISA)' },
  { id: 'placement-test', title: 'Diagnóstico Socrático de Nivel de Entrada' },
  { id: 'flexibilidad-ritmo', title: 'Respeto al Ritmo Individual: Sin Presiones ni Etiquetas' },
];

export const CurriculumEdades: React.FC = () => {
  const [selectedStageIndex, setSelectedStageIndex] = useState(2);
  const activeStage = STAGES[selectedStageIndex];

  return (
    <MethodologyPageLayout
      title="Currículum por Edades y Niveles"
      subtitle="Un itinerario pedagógico adaptado a cada fase del desarrollo neurológico infantil: desde los primeros juegos de conteo en 1º de Primaria hasta el rigor algebraico de 2º de la ESO."
      badge="Itinerario 6 a 14 Años"
      badgeColor="#2B5B84"
      pillarTag="Alineado con LOMLOE y PISA"
      targetAge="1º Primaria a 2º ESO"
      readTime="6 min"
      summary="SokraKids respeta los hitos evolutivos de Piaget y Bruner: los conceptos nacen siempre en representaciones visuales o manipulativas antes de introducir símbolos algebraicos abstractos. Cada nivel cuenta con generadores de ejercicios adaptativos infinitos."
      toc={TOC}
      prevPage={{ path: '/simulador-voz', label: 'Simulador de Voz' }}
      nextPage={{ path: '/pizarra-reactiva', label: 'Pizarra Reactiva' }}
    >
      {/* 1. Filosofía */}
      <section id="filosofia-itinerario" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <BookOpen className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. Filosofía del Itinerario: De lo Concreto a lo Abstracto
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          El error clásico de la enseñanza matemática consiste en saltar directamente a la fórmula sin haber construido la imagen mental previa. En SokraKids seguimos la secuencia <strong>Concreto → Pictórico → Abstracto</strong> (método Singapur / Bruner):
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl text-center shadow-[0_2px_0_#1E3A56]">
            <span className="text-xs font-black text-[#2B5B84] uppercase">Fase 1</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Concreto</h4>
            <p className="text-xs text-[#64748B]">
              Manipulación de objetos cotidianos: monedas, bloques, frutas y pesas en balanzas.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#FF8C42] rounded-2xl text-center shadow-[0_2px_0_#D96016]">
            <span className="text-xs font-black text-[#E06F26] uppercase">Fase 2</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Pictórico</h4>
            <p className="text-xs text-[#64748B]">
              La pizarra matemática dibuja diagramas de barras, porciones de pizza y rectas numéricas.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#38B000] rounded-2xl text-center shadow-[0_2px_0_#2D8C00]">
            <span className="text-xs font-black text-[#2D8C00] uppercase">Fase 3</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Abstracto</h4>
            <p className="text-xs text-[#64748B]">
              Fórmulas y ecuaciones en KaTeX con total soltura porque el símbolo ya tiene un significado profundo.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Selector Interactivo de Etapas */}
      <section id="etapas-interactivas" className="space-y-6 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. Las 4 Etapas del Currículum SokraKids
          </h2>
        </div>

        {/* Pestañas de selección */}
        <div className="flex flex-wrap gap-2">
          {STAGES.map((st, idx) => (
            <button
              key={st.id}
              onClick={() => setSelectedStageIndex(idx)}
              className={`px-4 py-2.5 rounded-2xl border-2 text-xs sm:text-sm font-bold font-quicksand transition-all ${
                selectedStageIndex === idx
                  ? 'bg-[#2B5B84] text-white border-[#1E3A56] shadow-[0_3px_0_#1E3A56] -translate-y-0.5'
                  : 'bg-white text-[#2B5B84] border-[#D0DBE5] hover:border-[#2B5B84]'
              }`}
            >
              {st.name}
            </button>
          ))}
        </div>

        {/* Tarjeta de la Etapa Activa */}
        <div className="crayon-card p-6 sm:p-8 bg-white relative">
          <div className="washi-tape">
            {activeStage.badge}
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-black font-quicksand text-[#1E293B]">
                {activeStage.name}
              </h3>
              <span className="text-xs font-black text-[#E06F26] bg-[#FFF3EB] px-3 py-1 rounded-xl border border-[#FF8C42]">
                {activeStage.age}
              </span>
            </div>

            <p className="text-sm font-medium text-[#475569] leading-relaxed mb-6">
              {activeStage.focus}
            </p>

            <div className="space-y-2 mb-6">
              <span className="text-xs font-black uppercase tracking-wider text-[#64748B]">
                Competencias Clave del Nivel:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {activeStage.competencies.map((comp, i) => (
                  <div key={i} className="p-3 bg-[#F8F9FA] border border-[#D0DBE5] rounded-xl flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5 stroke-[3]" />
                    <span className="text-xs font-semibold text-[#1E293B]">{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ejemplo de pregunta socrática */}
            <div className="p-4 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#2B5B84] block mb-1">
                Ejemplo de Diálogo con Sócrates en este Nivel:
              </span>
              <p className="text-xs sm:text-sm font-bold font-quicksand text-[#1E3A56] italic">
                {activeStage.sampleQuestion}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOMLOE */}
      <section id="alineacion-lomloe" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. Alineación con el Currículo Oficial (LOMLOE y PISA)
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          SokraKids no inventa un temario paralelo. Nuestros itinerarios cubren con exhaustividad los saberes básicos y los descriptores operativos de la ley educativa española (LOMLOE), así como las competencias del marco internacional PISA:
        </p>

        <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#475569]">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Sentido socioafectivo:</strong> Superación del bloqueo emocional ante el error y fomento de la curiosidad.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Razonamiento y prueba:</strong> Formular conjeturas, contrastar hipótesis y justificar el porqué de una deducción.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Modelización matemática:</strong> Traducir situaciones del mundo real a relaciones cuantitativas y ecuaciones.</span>
          </li>
        </ul>
      </section>

      {/* 4. Placement Test */}
      <section id="placement-test" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. Diagnóstico Socrático de Nivel de Entrada
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cuando un alumno entra por primera vez a SokraKids, no realiza un examen frío de opción múltiple. Sócrates mantiene una conversación corta y amena de 5 minutos, proponiendo 3 acertijos matemáticos progresivos para determinar con exactitud su punto óptimo de inicio en la Zona de Desarrollo Próximo.
        </p>
      </section>
    </MethodologyPageLayout>
  );
};
export default CurriculumEdades;

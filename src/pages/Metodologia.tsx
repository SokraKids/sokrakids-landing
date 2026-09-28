import React from 'react';
import { Link } from 'react-router-dom';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { 
  Brain, 
  Sparkles, 
  Mic, 
  Layers, 
  BookOpen, 
  PenTool, 
  CheckCircle2, 
  XCircle, 
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'aprender-a-pensar', title: 'Aprender a pensar, no a copiar: El manifiesto' },
  { id: 'neurociencia-voz', title: 'Neurociencia: Por qué verbalizar consolida la lógica' },
  { id: 'ciclo-socratico', title: 'El Ciclo Socrático de 4 Fases en el Aula' },
  { id: 'estudio-retencion', title: 'Evidencia Científica: 89% vs 28% de Retención' },
  { id: 'pilares-arquitectura', title: 'Nuestra Arquitectura Pedagógica Desacoplada' },
  { id: 'ruta-temas', title: 'Explora los Capítulos Metodológicos' },
];

export const Metodologia: React.FC = () => {
  return (
    <MethodologyPageLayout
      title="Metodología Pedagógica de SokraKids"
      subtitle="El marco científico y educativo que transforma cómo los niños de 6 a 14 años aprenden matemáticas: sin atajos pasivos, mediante micro-preguntas orales y andamiaje cognitivo."
      badge="Marco Metodológico Global"
      badgeColor="#2B5B84"
      pillarTag="Pedagogía Cognitiva Activa"
      targetAge="6 a 14 Años"
      readTime="7 min"
      summary="SokraKids sustituye la resolución mecánica por el andamiaje socrático. Nuestro sistema tiene vetado por software entregar la respuesta directa a un ejercicio: guía al alumno descomponiendo cada dificultad en preguntas orientadoras para que la deducción y la satisfacción del descubrimiento sean 100% suyas."
      toc={TOC}
      nextPage={{ path: '/metodo-socratico', label: 'Método Socrático en Profundidad' }}
    >
      {/* 1. Manifiesto */}
      <section id="aprender-a-pensar" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Brain className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. Aprender a pensar, no a copiar: El manifiesto
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En la era de las aplicaciones que escanean deberes y de los modelos de IA generativa capaces de resolver cualquier problema en milisegundos, los estudiantes se enfrentan a un peligro invisible pero devastador: <strong className="text-[#1E293B]">la atrofia del esfuerzo deductivo</strong>.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cuando un niño copia una solución matemática ya masticada, experimenta un espejismo cognitivo conocido como <em>ilusión de competencia</em>. Cree que domina el concepto porque lo ve claro sobre el papel. Sin embargo, en el aula presencial, ante la primera variación de un examen, el bloqueo es inmediato.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-[#FFF8F8] border-2 border-[#E06F26]/60 rounded-2xl">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#E06F26] mb-2">
              <XCircle className="w-4 h-4" /> Paradigma Pasivo Tradicional
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#475569] leading-relaxed">
              El alumno pide la respuesta → El bot la entrega al instante → Cero esfuerzo neuronal → Olvido del 72% del contenido a las 48 horas.
            </p>
          </div>

          <div className="p-4 bg-[#F4FBF1] border-2 border-[#38B000] rounded-2xl shadow-[0_2px_0_#2D8C00]">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2D8C00] mb-2">
              <CheckCircle2 className="w-4 h-4" /> Paradigma Socrático SokraKids
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B] leading-relaxed">
              El alumno plantea una duda → Sócrates devuelve una micro-pregunta orientadora → El niño deduce la regla → Asimilación profunda y duradera.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Neurociencia y Voz */}
      <section id="neurociencia-voz" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Mic className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. Neurociencia: Por qué verbalizar consolida la lógica
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Numerosas investigaciones en psicología del aprendizaje demuestran el denominado <strong className="text-[#1E293B]">efecto de auto-explicación</strong>: el acto físico de verbalizar un proceso mental obliga al cerebro a estructurar pensamientos dispersos en una cadena lógica coherente.
        </p>

        <div className="crayon-card p-6 bg-white space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EBF8E6] text-[#38B000] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black font-quicksand text-[#1E293B]">Eliminación de la fricción del teclado</h3>
              <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-1 leading-relaxed">
                Para un niño de 8 o 11 años, escribir fracciones, exponentes y paréntesis en un teclado o en una pantalla táctil consume hasta el 40% de su memoria de trabajo. Al interactuar 100% por voz, el 100% de su energía cognitiva se concentra exclusivamente en el razonamiento matemático.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FFF3EB] text-[#FF8C42] flex items-center justify-center shrink-0 mt-0.5">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-black font-quicksand text-[#1E293B]">Consolidación en la memoria a largo plazo</h3>
              <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-1 leading-relaxed">
                Cuando el niño escucha su propia voz diciendo <em>"para mantener la balanza igual tengo que restar 4 en los dos lados"</em>, se activan áreas auditivas y motoras del córtex frontal, sellando el concepto con mayor profundidad que la simple lectura pasiva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Ciclo Socrático */}
      <section id="ciclo-socratico" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. El Ciclo Socrático de 4 Fases en el Aula
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cada interacción de Sócrates con el alumno sigue una secuencia pedagógica rigurosa y adaptativa:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56]">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#2B5B84] px-2 py-0.5 rounded-md">
              Fase 1
            </span>
            <h3 className="text-base font-black font-quicksand text-[#1E293B] mt-2 mb-1">
              Micro-Pregunta Orientadora
            </h3>
            <p className="text-xs font-semibold text-[#64748B] leading-relaxed">
              Sócrates localiza el nudo del problema y formula una pregunta sencilla que enfoca la atención del niño sin desvelar la operación.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#D96016]">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#FF8C42] px-2 py-0.5 rounded-md">
              Fase 2
            </span>
            <h3 className="text-base font-black font-quicksand text-[#1E293B] mt-2 mb-1">
              Hipótesis del Alumno
            </h3>
            <p className="text-xs font-semibold text-[#64748B] leading-relaxed">
              El estudiante verbaliza libremente su intuición. Si es errónea, Sócrates nunca dice "mal", sino que explora la consecuencia del error.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#38B000] rounded-2xl shadow-[0_3px_0_#2D8C00]">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#38B000] px-2 py-0.5 rounded-md">
              Fase 3
            </span>
            <h3 className="text-base font-black font-quicksand text-[#1E293B] mt-2 mb-1">
              Andamiaje Reactivo
            </h3>
            <p className="text-xs font-semibold text-[#64748B] leading-relaxed">
              La pizarra matemática viva resalta términos visuales (bloques, pizzas, balanzas) sincronizados con las palabras del tutor y el niño.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56]">
            <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#2B5B84] px-2 py-0.5 rounded-md">
              Fase 4
            </span>
            <h3 className="text-base font-black font-quicksand text-[#1E293B] mt-2 mb-1">
              Momento ¡Eureka! y Refuerzo
            </h3>
            <p className="text-xs font-semibold text-[#64748B] leading-relaxed">
              El niño resuelve el paso por sí mismo. Se refuerza la perseverancia y la confianza, no la velocidad mecánica.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Estudio de Retención */}
      <section id="estudio-retencion" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. Evidencia Científica: 89% vs 28% de Retención
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Los datos pedagógicos son concluyentes: la retención conceptual a las 48 horas se triplica cuando el alumno experimenta el proceso de descubrimiento guiado.
        </p>

        <div className="p-5 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_4px_0_#1E3A56] space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-[#38B000] font-black">Método Socrático por Voz (SokraKids)</span>
              <span className="text-[#38B000] font-black">89% Retención</span>
            </div>
            <div className="w-full h-3.5 bg-[#EAF0F6] rounded-full overflow-hidden border border-[#D0DBE5]">
              <div className="h-full bg-[#38B000] rounded-full" style={{ width: '89%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-[#64748B]">Clase magistral pasiva tradicional</span>
              <span className="text-[#64748B] font-black">46% Retención</span>
            </div>
            <div className="w-full h-3.5 bg-[#EAF0F6] rounded-full overflow-hidden border border-[#D0DBE5]">
              <div className="h-full bg-[#94A3B8] rounded-full" style={{ width: '46%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-[#E06F26]">Bots y apps con entrega directa de respuesta</span>
              <span className="text-[#E06F26] font-black">28% Retención</span>
            </div>
            <div className="w-full h-3.5 bg-[#EAF0F6] rounded-full overflow-hidden border border-[#D0DBE5]">
              <div className="h-full bg-[#FF8C42] rounded-full" style={{ width: '28%' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Arquitectura Pedagógica Desacoplada */}
      <section id="pilares-arquitectura" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            5. Nuestra Arquitectura Pedagógica Desacoplada
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Para garantizar que el tutor nunca regale respuestas, SokraKids no utiliza un prompt estándar. Empleamos un grafo agéntico con guardrails pedagógicos estrictos que evalúan cada turno de conversación:
        </p>

        <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#475569]">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Filtro Anti-Spoiler:</strong> Si la IA generase por error el resultado numérico final, el guardrail intercepta la salida y fuerza una reformulación en forma de pregunta.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Detección Semántica de Lagunas:</strong> Cada error se categoriza con embeddings matemáticos (pgvector) para identificar la causa raíz.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span><strong>Latencia Ultra-Baja:</strong> Streaming continuo de voz para que la conversación fluya con naturalidad sin pausas robóticas.</span>
          </li>
        </ul>
      </section>

      {/* 6. Enlaces a los Capítulos */}
      <section id="ruta-temas" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
          6. Explora los Capítulos Metodológicos en Detalle
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/metodo-socratico"
            className="p-5 bg-white border-2 border-[#2B5B84] hover:border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_4px_0_#D96016] transition-all group"
          >
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] group-hover:text-[#FF8C42]">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-black font-quicksand text-base">Método Socrático</h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Descubre cómo la mayéutica transforma el error en una pista deductiva paso a paso.
            </p>
          </Link>

          <Link
            to="/andamiaje-cognitivo"
            className="p-5 bg-white border-2 border-[#2B5B84] hover:border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_4px_0_#D96016] transition-all group"
          >
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] group-hover:text-[#FF8C42]">
              <Layers className="w-5 h-5" />
              <h3 className="font-black font-quicksand text-base">Andamiaje Cognitivo</h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              La teoría de Vygotsky y los 5 niveles de apoyo progresivo hasta la autonomía total.
            </p>
          </Link>

          <Link
            to="/simulador-voz"
            className="p-5 bg-white border-2 border-[#2B5B84] hover:border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_4px_0_#D96016] transition-all group"
          >
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] group-hover:text-[#FF8C42]">
              <Mic className="w-5 h-5" />
              <h3 className="font-black font-quicksand text-base">Simulador de Voz</h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Prueba en directo conversaciones socráticas por voz con síntesis auditiva en tiempo real.
            </p>
          </Link>

          <Link
            to="/curriculum-edades"
            className="p-5 bg-white border-2 border-[#2B5B84] hover:border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_4px_0_#D96016] transition-all group"
          >
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] group-hover:text-[#FF8C42]">
              <BookOpen className="w-5 h-5" />
              <h3 className="font-black font-quicksand text-base">Currículum por Edades</h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              De 1º de Primaria a 2º de la ESO: temarios, objetivos y competencias adaptadas.
            </p>
          </Link>

          <Link
            to="/pizarra-reactiva"
            className="p-5 bg-white border-2 border-[#2B5B84] hover:border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#1E3A56] hover:shadow-[0_4px_0_#D96016] transition-all group sm:col-span-2"
          >
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] group-hover:text-[#FF8C42]">
              <PenTool className="w-5 h-5" />
              <h3 className="font-black font-quicksand text-base">Pizarra Reactiva</h3>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              La pizarra matemática viva sincronizada en tiempo real con las palabras del alumno mediante KaTeX y transformaciones algebraicas fluidas.
            </p>
          </Link>
        </div>
      </section>
    </MethodologyPageLayout>
  );
};
export default Metodologia;

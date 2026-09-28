import React from 'react';
import { Link } from 'react-router-dom';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp, 
  Heart, 
  ArrowRight,
  Target,
  Brain
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'triangulacion-pedagogica', title: 'La Triangulación Virtuosa: Alumno, Docente y Familia' },
  { id: 'metricas-cualitativas', title: 'Métricas de Razonamiento vs. Simples Aciertos Numéricos' },
  { id: 'desterrar-ansiedad-hogar', title: 'Erradicar la Ansiedad Matemática en las Tardes de Deberes' },
  { id: 'continuidad-aula-casa', title: 'El Puente Aula-Hogar: Continuidad sin Sobrecarga' },
  { id: 'comparativa-tutoria', title: 'Comparativa: Modelos Tradicionales vs. Tutor Socrático' },
  { id: 'guia-acompanamiento', title: 'Guía para Familias: El Arte de No Intervenir Demasiado' },
];

export const EducadoresHogar: React.FC = () => {
  return (
    <EducatorsPageLayout
      title="Educadores & Hogar: La Alianza para Aprender a Pensar"
      subtitle="Unimos la solidez didáctica de las aulas escolares con la calidez del hogar, empoderando al estudiante para construir su propia autonomía matemática."
      badge="Ecosistema Educativo"
      badgeColor="#38B000"
      audienceTag="Docentes, Familias y Centros Educativos"
      readTime="7 min"
      summary="SokraKids transforma la relación con las matemáticas tanto en clase como en casa: sustituimos la frustración de las tardes de deberes por diálogos socráticos enriquecedores, facilitando a profesores y familias métricas de razonamiento profundo en lugar de memorización mecánica."
      toc={TOC}
      nextPage={{ path: '/planes-familias', label: 'Planes para Familias' }}
    >
      
      {/* 1. Triangulación Pedagógica */}
      <section id="triangulacion-pedagogica" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Pedagogía Colaborativa</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          La Triangulación Virtuosa: Alumno, Docente y Familia
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          El éxito del aprendizaje no depende de la memorización solitaria ni de la sobreprotección constante de los adultos. En SokraKids creemos firmemente en la <strong>triangulación virtuosa</strong>: un modelo donde cada actor cumple un rol pedagógico claro, sin invadir la autonomía del niño.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30">
            <div className="w-9 h-9 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-black text-sm mb-3">
              1
            </div>
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1">
              El Estudiante (Protagonista)
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed font-semibold">
              Verbaliza sus deducciones en voz alta, propone hipótesis sin miedo al error y experimenta el gozo de llegar a la solución por sí mismo.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/30">
            <div className="w-9 h-9 rounded-xl bg-[#38B000] text-white flex items-center justify-center font-black text-sm mb-3">
              2
            </div>
            <h4 className="text-sm font-black font-quicksand text-[#2B8000] mb-1">
              El Docente (Estratega)
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed font-semibold">
              Diseña los itinerarios didácticos y consulta el Radar de Lagunas para identificar bloqueos estructurales antes de que se conviertan en fracaso escolar.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF3EB] border-2 border-[#FF8C42]/30">
            <div className="w-9 h-9 rounded-xl bg-[#FF8C42] text-white flex items-center justify-center font-black text-sm mb-3">
              3
            </div>
            <h4 className="text-sm font-black font-quicksand text-[#E06F26] mb-1">
              La Familia (Apoyo Afectivo)
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed font-semibold">
              Proporciona un ambiente libre de juicios y tensiones, sustituyendo la temida pregunta "¿ya has terminado los deberes?" por "¿qué acertijo has descubierto hoy?".
            </p>
          </div>
        </div>
      </section>

      {/* 2. Métricas Cualitativas */}
      <section id="metricas-cualitativas" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Diagnóstico Profundo</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Métricas de Razonamiento vs. Simples Aciertos Numéricos
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Las plataformas tradicionales de matemáticas evalúan con un simple <em>correcto (1)</em> o <em>incorrecto (0)</em>. Este enfoque es ciego: no distingue entre un acierto por puro azar y una deducción deductiva brillante que falló en un cálculo menor.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-xs">
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] font-black text-sm">
              <Brain className="w-4 h-4 text-[#FF8C42]" />
              <span>Profundidad Deductiva</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Mide la capacidad del niño para justificar cada paso con sus propias palabras, estableciendo analogías lógicas sólidas antes de realizar cualquier operación.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-xs">
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] font-black text-sm">
              <Target className="w-4 h-4 text-[#38B000]" />
              <span>Resiliencia ante el Error</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Evalúa si el estudiante acepta la pista socrática para corregir su hipótesis o si abandona la tarea al primer tropiezo, incentivando la perseverancia positiva.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-xs">
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] font-black text-sm">
              <TrendingUp className="w-4 h-4 text-[#2B5B84]" />
              <span>Velocidad de Asimilación</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Registra cómo evoluciona la necesidad de pistas (andamiaje) a lo largo del tiempo. A medida que el niño interioriza el concepto, las preguntas se reducen.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border-2 border-[#CBD5E1] shadow-xs">
            <div className="flex items-center gap-2 mb-2 text-[#2B5B84] font-black text-sm">
              <Sparkles className="w-4 h-4 text-[#FFB703]" />
              <span>Precisión de Vocabulario Lógico</span>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Analiza la riqueza de términos matemáticos ("equivalente", "proporcional", "variable") que el alumno incorpora de forma natural a su expresión oral.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Desterrar la Ansiedad en el Hogar */}
      <section id="desterrar-ansiedad-hogar" className="crayon-card p-6 sm:p-8 bg-[#FFF9F5] border-2 border-[#FF8C42]/50">
        <div className="washi-tape">Salud Emocional</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Erradicar la Ansiedad Matemática en las Tardes de Deberes
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          En millones de hogares, las 18:00 h es la hora del conflicto: cuadernos arrugados, lágrimas de frustración y padres sobrepasados intentando recordar cómo se resuelven las ecuaciones de primer grado o el mínimo común múltiplo.
        </p>

        <div className="p-5 rounded-2xl bg-white border-2 border-[#FF8C42]/30 mb-6">
          <h4 className="text-sm font-black font-quicksand text-[#E06F26] mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 fill-[#FF8C42]" />
            ¿Cómo transforma SokraKids la dinámica en casa?
          </h4>
          <ul className="space-y-3 text-xs sm:text-sm font-semibold text-[#475569]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>El padre deja de ser el policía evaluador:</strong> Sócrates asume el papel de guía pedagógico paciente, permitiendo que la madre o el padre sea un acompañante amoroso.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>Cero regañinas por errores:</strong> El tutor socrático nunca se cansa, nunca juzga y jamás muestra impaciencia, sin importar cuántas veces haya que reformular la pregunta.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>Sesiones cortas y de alta concentración:</strong> Con 15 minutos diarios de diálogo activo se logran mejores resultados cognitivos que con 2 horas de fichas repetitivas.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. El Puente Aula-Hogar */}
      <section id="continuidad-aula-casa" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Continuidad Didáctica</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          El Puente Aula-Hogar: Continuidad sin Sobrecarga
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Cuando el colegio utiliza <strong>SokraKids en el Aula</strong> y el alumno practica en casa con los <strong>Planes para Familias</strong>, se genera una sinergia pedagógica perfecta: el docente conoce de antemano qué conceptos ya domina el estudiante y qué áreas requieren refuerzo colectivo al día siguiente.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-2 font-quicksand">
              🏫 Para el Colegio
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Elimina la necesidad de corregir montones de deberes mecánicos en papel. El profesor recibe un mapa visual con las lagunas de toda la clase consolidado en 30 segundos.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#38B000] mb-2 font-quicksand">
              🏡 Para la Familia
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Transparencia absoluta sin tener que interpretar exámenes confusos. Las familias acceden a un informe semanal en lenguaje claro y accesible.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Comparativa con Modelos Tradicionales */}
      <section id="comparativa-tutoria" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Análisis Comparativo</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Comparativa: Modelos Tradicionales vs. Tutor Socrático
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm font-semibold border-collapse">
            <thead>
              <tr className="border-b-2 border-[#2B5B84]/20 text-[#2B5B84] font-black font-quicksand">
                <th className="py-3 px-3">Característica</th>
                <th className="py-3 px-3 bg-[#F1F5F9] rounded-t-xl">Clases Particulares Tradicionales</th>
                <th className="py-3 px-3 bg-[#EAF6ED] text-[#2B8000] rounded-t-xl">SokraKids Tutor Socrático</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
              <tr>
                <td className="py-3 px-3 font-bold text-[#1E293B]">Coste promedio</td>
                <td className="py-3 px-3 bg-[#F8FAFC]">15€ - 25€ / hora (150€/mes)</td>
                <td className="py-3 px-3 bg-[#F3FAF5] font-black text-[#2B8000]">Desde 9,99€ / mes ilimitado</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-[#1E293B]">Disponibilidad</td>
                <td className="py-3 px-3 bg-[#F8FAFC]">Horario fijo y desplazamientos</td>
                <td className="py-3 px-3 bg-[#F3FAF5] font-black text-[#2B8000]">24/7 en cualquier momento y lugar</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-[#1E293B]">Enfoque metodológico</td>
                <td className="py-3 px-3 bg-[#F8FAFC]">Frecuentemente directivo (dan la respuesta)</td>
                <td className="py-3 px-3 bg-[#F3FAF5] font-black text-[#2B8000]">Mayéutica pura (micro-preguntas)</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-[#1E293B]">Paciencia y repetición</td>
                <td className="py-3 px-3 bg-[#F8FAFC]">Limitada al cansancio humano</td>
                <td className="py-3 px-3 bg-[#F3FAF5] font-black text-[#2B8000]">Infinita, adaptativa y positiva</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-bold text-[#1E293B]">Diagnóstico de raíz</td>
                <td className="py-3 px-3 bg-[#F8FAFC]">Subjetivo según el profesor</td>
                <td className="py-3 px-3 bg-[#F3FAF5] font-black text-[#2B8000]">Radar ontológico de lagunas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Guía de Acompañamiento para Familias */}
      <section id="guia-acompanamiento" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Consejos Prácticos</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Guía para Familias: El Arte de No Intervenir Demasiado
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Como madres y padres, nuestro primer instinto cuando vemos a nuestro hijo dudar es resolverle la duda al instante. Paradójicamente, este acto de cariño frena su madurez deductiva. He aquí nuestras 4 recomendaciones de oro:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2B5B84] text-white flex items-center justify-center text-xs">1</span>
              Premia la pregunta, no la respuesta
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              En lugar de alabar únicamente cuando saca un 10, dile: "¡Qué pregunta tan ingeniosa le has hecho a Sócrates para entender ese problema!".
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2B5B84] text-white flex items-center justify-center text-xs">2</span>
              Respeta los silencios reflexivos
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Cuando el niño se quede callado frente a la pantalla, no te apresures a hablar. Ese silencio es su cerebro reorganizando conceptos y neuronas.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2B5B84] text-white flex items-center justify-center text-xs">3</span>
              Normaliza que equivocarse es natural
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Si tu hijo comete un error, sonríe y dile: "¡Fantástico! Ya sabemos por dónde no es. ¿Qué pista nueva te ha dado Sócrates?".
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#2B5B84] text-white flex items-center justify-center text-xs">4</span>
              Establece una rutina breve y constante
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              15 minutos diarios a la misma hora antes de la cena construyen un hábito cognitivo duradero sin fatiga mental.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/30">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#38B000] shrink-0" />
            <div>
              <p className="text-xs font-black text-[#2B8000] font-quicksand">
                ¿Quieres conocer los planes disponibles para casa o tu colegio?
              </p>
              <p className="text-xs text-[#475569] font-medium">
                Sin compromiso, con periodo de prueba gratuito y cancelación en un solo clic.
              </p>
            </div>
          </div>
          <Link
            to="/planes-familias"
            className="crayon-btn-primary px-4 py-2 text-xs flex items-center gap-1.5 shrink-0"
          >
            <span>Ver Planes Familiares</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};

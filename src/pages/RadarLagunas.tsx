import React from 'react';
import { Link } from 'react-router-dom';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  Target, 
  GitBranch, 
  HelpCircle, 
  ArrowRight,
  ShieldAlert,
  Zap,
  Activity
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'sintoma-vs-raiz', title: 'El Síntoma Superficial vs. La Raíz Ontológica' },
  { id: 'grafo-conocimiento', title: 'El Grafo de Conocimiento Matemático de SokraKids' },
  { id: 'algoritmo-rastreo', title: 'Cómo Detecta Sócrates la Laguna Oculta en Tiempo Real' },
  { id: 'prevencion-ansiedad', title: 'Prevención Temprana de la Ansiedad Matemática' },
  { id: 'caso-estudio-fracciones', title: 'Caso Práctico: El Misterio del Denominador Rebelde' },
  { id: 'informe-visual-arbol', title: 'El Árbol Conceptual: Visualización para Padres y Docentes' },
];

export const RadarLagunas: React.FC = () => {
  return (
    <EducatorsPageLayout
      title="Radar de Lagunas Conceptuales: Diagnóstico en la Raíz"
      subtitle="Las matemáticas son un edificio donde cada ladrillo descansa sobre el anterior. Descubre cómo nuestro motor ontológico localiza y sanea la base antes de que el edificio tambalee."
      badge="Tecnología Diagnóstica"
      badgeColor="#FF8C42"
      audienceTag="Pedagogía Basada en Evidencias & Grafos"
      readTime="6 min"
      summary="Cuando un niño falla al despejar una incógnita en 1º de ESO, el 80% de las veces la causa no es el álgebra, sino un concepto frágil de 4º de Primaria (como el principio de equilibrio o las propiedades de la resta). El Radar de Lagunas identifica esa causa invisible y la repara socráticamente."
      toc={TOC}
      prevPage={{ path: '/sokrakids-aula', label: 'SokraKids en el Aula' }}
      nextPage={{ path: '/acceso-prioritario', label: 'Acceso Prioritario' }}
    >
      
      {/* 1. Síntoma vs Raíz */}
      <section id="sintoma-vs-raiz" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Principio de Diagnóstico</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          El Síntoma Superficial vs. La Raíz Ontológica
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Imagina a un médico que solo receta pastillas para la fiebre sin investigar la infección subyacente. La enseñanza matemática tradicional a menudo comete este error: ante un fallo en un examen, se le imponen al alumno 50 ejercicios idénticos más. El resultado es frustración, cansancio y una aversión creciente hacia la asignatura.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-5 rounded-2xl bg-[#FFF3EB] border-2 border-[#FF8C42]/40">
            <div className="flex items-center gap-2 mb-2 text-[#E06F26] font-black text-sm">
              <ShieldAlert className="w-5 h-5 text-[#E06F26]" />
              <span>Enfoque Convencional (Penaliza el Síntoma)</span>
            </div>
            <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
              "El alumno no sabe resolver <code>2x + 6 = 14</code>. Diagnóstico: Debe hacer 30 fichas de álgebra más para automatizar la regla de 'lo que está sumando pasa restando'".
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/40">
            <div className="flex items-center gap-2 mb-2 text-[#2B8000] font-black text-sm">
              <Target className="w-5 h-5 text-[#38B000]" />
              <span>Radar de SokraKids (Sanea la Raíz)</span>
            </div>
            <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
              "El alumno memorizó una regla nemotécnica sin entender que el signo '=' representa una balanza en equilibrio. La laguna está en el concepto de igualdad recíproca de 3º de Primaria".
            </p>
          </div>
        </div>
      </section>

      {/* 2. El Grafo de Conocimiento */}
      <section id="grafo-conocimiento" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Arquitectura Ontológica</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          El Grafo de Conocimiento Matemático de SokraKids
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Todo el currículum de 1º de Primaria a 2º de ESO está modelado en un <strong>grafo acíclico dirigido (DAG)</strong> con más de 450 micro-conceptos interconectados. Cada concepto tiene pre-requisitos obligatorios y habilidades puente:
        </p>

        <div className="p-5 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] space-y-4 mb-6">
          <div className="flex items-center gap-3">
            <GitBranch className="w-5 h-5 text-[#2B5B84] shrink-0" />
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#2B5B84] font-quicksand block">
                Nivel Raíz (6-8 años)
              </span>
              <p className="text-xs text-[#64748B] font-semibold">
                Conservación de la cantidad, noción de parte-todo, conteo espacial y reversibilidad operativa.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-[#E2E8F0] pt-3">
            <GitBranch className="w-5 h-5 text-[#FF8C42] shrink-0" />
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#E06F26] font-quicksand block">
                Nivel Estructural (9-11 años)
              </span>
              <p className="text-xs text-[#64748B] font-semibold">
                Proporcionalidad, fracciones como operadores de partición, geometría bidimensional y compensación aditiva.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 border-t border-[#E2E8F0] pt-3">
            <GitBranch className="w-5 h-5 text-[#38B000] shrink-0" />
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#2B8000] font-quicksand block">
                Nivel Abstracto (12-14 años)
              </span>
              <p className="text-xs text-[#64748B] font-semibold">
                Variables simbólicas, ecuaciones lineales, números enteros negativos y generalización deductiva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Algoritmo de Rastreo en Tiempo Real */}
      <section id="algoritmo-rastreo" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Inteligencia Pedagógica</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Cómo Detecta Sócrates la Laguna Oculta en Tiempo Real
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Durante una sesión de voz, Sócrates no evalúa solo la respuesta numérica final, sino las vacilaciones orales y la estructura lógica de los argumentos del alumno:
        </p>

        <div className="space-y-3 mb-6">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-start gap-3">
            <Activity className="w-5 h-5 text-[#2B5B84] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand">
                1. Detección de Discrepancia Lógica
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                Si el alumno afirma "un cuarto es más grande que un medio porque cuatro es mayor que dos", el sistema activa la etiqueta <code>laguna:fracciones_inversion_magnitud</code>.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-[#FF8C42] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand">
                2. Pregunta de Verificación de Hipótesis
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                Sócrates cambia inmediatamente a una analogía física: "Si tenemos una pizza y la partimos en 4 trozos, ¿el trozo es mayor o menor que si solo la partimos en 2?".
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand">
                3. Reconfiguración Inmediata del Grafo
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                En cuanto el estudiante verbaliza el descubrimiento ("¡Al repartir entre más, cada trozo es más pequeño!"), el nodo se marca como <em>reparado</em> y se continúa con el objetivo curricular original.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Prevención de la Ansiedad Matemática */}
      <section id="prevencion-ansiedad" className="crayon-card p-6 sm:p-8 bg-[#FFF9F5] border-2 border-[#FF8C42]/50">
        <div className="washi-tape">Salud Cognitiva</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Prevención Temprana de la Ansiedad Matemática
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Diversos estudios en neuroeducación constatan que la "ansiedad matemática" no surge por falta de capacidad intelectual, sino por la acumulación no resuelta de micro-lagunas invisibles que hacen que las materias posteriores parezcan una lengua ininteligible.
        </p>

        <div className="p-5 rounded-2xl bg-white border-2 border-[#FF8C42]/30 text-xs sm:text-sm font-semibold text-[#475569] leading-relaxed">
          Al intervenir antes de que la laguna se convierta en una bola de nieve emocional, el alumno mantiene intacta su autoestima y percibe las matemáticas como un juego de lógica apasionante en lugar de una amenaza.
        </div>
      </section>

      {/* 5. Caso Práctico */}
      <section id="caso-estudio-fracciones" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Caso en Vivo</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Caso Práctico: El Misterio del Denominador Rebelde
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30 space-y-3">
          <div className="flex items-center justify-between text-xs font-black uppercase text-[#2B5B84] font-quicksand">
            <span>Diagnóstico en 5º de Primaria</span>
            <span className="text-[#38B000]">Resuelto en 4 minutos</span>
          </div>
          <p className="text-xs sm:text-sm text-[#334155] font-semibold leading-relaxed">
            <strong>Situación inicial:</strong> El alumno sumaba fracciones de distinto denominador sumando numeradores y denominadores en línea (1/2 + 1/4 = 2/6).
          </p>
          <p className="text-xs sm:text-sm text-[#334155] font-semibold leading-relaxed">
            <strong>Rastreo del Radar:</strong> Detectó que el estudiante no visualizaba el denominador como el "nombre del tamaño del trozo" sino como un número independiente. Sócrates le guió con tarta de cumpleaños hasta que el niño razonó por qué necesitaba trozos del mismo tamaño antes de sumarlos.
          </p>
        </div>
      </section>

      {/* 6. Informe Visual del Árbol Conceptual */}
      <section id="informe-visual-arbol" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Transparencia Total</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          El Árbol Conceptual: Visualización para Padres y Docentes
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Tanto en el panel familiar como en el del profesor, el progreso se representa mediante un árbol vivo interactivo:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <span className="text-2xl mb-1 block">🌿</span>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Ramas Consolidadas
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Habilidades asimiladas que el estudiante domina y aplica sin esfuerzo.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <span className="text-2xl mb-1 block">🌱</span>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Brotes Activos
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Conceptos en proceso de andamiaje actual en las sesiones de la semana.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <span className="text-2xl mb-1 block">🔍</span>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Raíces a Sanear
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Lagunas previas identificadas que Sócrates reforzará en las próximas sesiones.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/30">
          <div>
            <p className="text-xs font-black text-[#2B8000] font-quicksand">
              ¿Quieres asegurar tu plaza en el programa pionero?
            </p>
            <p className="text-xs text-[#475569] font-medium">
              Obtén acceso prioritario y precio vitalicio exclusivo para las primeras 500 familias.
            </p>
          </div>
          <Link
            to="/acceso-prioritario"
            className="crayon-btn-primary px-4 py-2 text-xs flex items-center gap-1.5"
          >
            <span>Unirse a la Lista Prioritaria</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};

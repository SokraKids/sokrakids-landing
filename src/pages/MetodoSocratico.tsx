import React from 'react';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { 
  Sparkles, 
  HelpCircle, 
  Scale, 
  CheckCircle2, 
  Brain,
  Lightbulb,
  Heart
} from 'lucide-react';
import { Socrates } from '../components/Socrates';

const TOC: TocItem[] = [
  { id: 'que-es-mayeutica', title: '¿Qué es la Mayéutica aplicada a las Matemáticas?' },
  { id: 'anatomia-micro-preguntas', title: 'Anatomía de las Micro-Preguntas Orientadoras' },
  { id: 'el-error-como-pista', title: 'El Error como la Mejor Pista Deductiva' },
  { id: 'dialogo-real-algebra', title: 'Caso Práctico 1: Ecuación y Balanza Lógica' },
  { id: 'dialogo-real-fracciones', title: 'Caso Práctico 2: La Paradoja de las Fracciones' },
  { id: 'mentalidad-crecimiento', title: 'Desterrar la Frustración: Mentalidad de Crecimiento' },
];

export const MetodoSocratico: React.FC = () => {
  return (
    <MethodologyPageLayout
      title="El Método Socrático en Matemáticas"
      subtitle="La mayéutica clásica adaptada a la era de la inteligencia artificial: guiar al alumno para que 'dé a luz' la solución por sí mismo a través del diálogo reflexivo."
      badge="Pedagogía Clásica + IA"
      badgeColor="#FF8C42"
      pillarTag="Diálogo Reflexivo"
      targetAge="Primaria y ESO"
      readTime="6 min"
      summary="El método socrático se basa en una certeza psicológica: el alumno no interioriza una regla matemática cuando se la dictan, sino cuando experimenta la necesidad lógica de aplicarla. Sócrates guía al niño con preguntas amables que iluminan el siguiente paso sin resolverlo."
      toc={TOC}
      prevPage={{ path: '/metodologia', label: 'Visión Metodológica' }}
      nextPage={{ path: '/andamiaje-cognitivo', label: 'Andamiaje Cognitivo' }}
    >
      {/* 1. Mayéutica */}
      <section id="que-es-mayeutica" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. ¿Qué es la Mayéutica aplicada a las Matemáticas?
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Hace más de dos mil años, Sócrates afirmaba que su oficio no era enseñar conocimientos prefabricados, sino actuar como una comadrona intelectual: ayudar a las personas a <strong>alumbrar la verdad que ya reside en su capacidad lógica</strong>.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En matemáticas, los niños a menudo creen que son "malos con los números" simplemente porque no recuerdan una regla mecánica. SokraKids traslada la mayéutica al siglo XXI: en lugar de memorizar sin comprender, Sócrates formula preguntas que activan el sentido común del niño, guiándolo para que redescubra los principios matemáticos con sus propias palabras.
        </p>

        {/* Tarjeta Ilustrada con Sócrates */}
        <div className="crayon-card p-6 bg-white flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0 flex items-center justify-center">
            <Socrates size={130} state="idle" showBubble={false} showThought={false} slate="x = ?" />
          </div>
          <div>
            <h3 className="text-lg font-black font-quicksand text-[#1E293B] mb-2">
              La Regla de Oro de Sócrates
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#64748B] leading-relaxed">
              <em>"Nunca le digas a un estudiante lo que puede deducir por sí mismo con una buena pregunta."</em> Cuando el niño pronuncia la solución, su cerebro libera dopamina por logro personal, consolidando la autoestima y el amor por la ciencia.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Micro-Preguntas */}
      <section id="anatomia-micro-preguntas" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <HelpCircle className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. Anatomía de las Micro-Preguntas Orientadoras
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          No todas las preguntas educan. Una pregunta demasiado abierta paraliza al alumno (<em>"¿Cómo se resuelve esta ecuación cuadrática?"</em>), mientras que una pregunta con respuesta implícita es un examen disimulado (<em>"¿Hay que sumar 4, verdad?"</em>).
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Las <strong>micro-preguntas socráticas</strong> de SokraKids cumplen tres leyes inmutables:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_2px_0_#1E3A56]">
            <span className="text-xs font-black text-[#2B5B84] uppercase">Ley 1</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Aislar una variable mental</h4>
            <p className="text-xs text-[#64748B]">
              La pregunta enfoca un único aspecto a la vez, evitando la sobrecarga de la memoria de trabajo.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#FF8C42] rounded-2xl shadow-[0_2px_0_#D96016]">
            <span className="text-xs font-black text-[#E06F26] uppercase">Ley 2</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Metáfora tangible</h4>
            <p className="text-xs text-[#64748B]">
              Conecta el símbolo abstracto con una experiencia física: una balanza, una pizza, una escalera de enteros.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#38B000] rounded-2xl shadow-[0_2px_0_#2D8C00]">
            <span className="text-xs font-black text-[#2D8C00] uppercase">Ley 3</span>
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mt-1 mb-1">Autovalidación</h4>
            <p className="text-xs text-[#64748B]">
              Invita al alumno a comprobar su respuesta antes de avanzar: "¿Tiene sentido el resultado obtenido?".
            </p>
          </div>
        </div>
      </section>

      {/* 3. El error como pista */}
      <section id="el-error-como-pista" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Lightbulb className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. El Error como la Mejor Pista Deductiva
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En la escuela tradicional, equivocarse genera ansiedad porque suele penalizarse con tinta roja. En SokraKids, <strong>el error es celebrado como el momento más valioso de la sesión</strong>.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cuando un alumno responde algo incorrecto (por ejemplo: dice que <em>"1/4 es mayor que 1/2 porque 4 es mayor que 2"</em>), Sócrates no dice <em>"Incorrecto"</em>. En su lugar, aplica una técnica llamada <em>reducción al absurdo amable</em>:
        </p>

        <div className="p-5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-2xl space-y-2">
          <div className="text-xs font-black uppercase tracking-wider text-[#E06F26]">
            Ejemplo de Reencuadre Socrático
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#1E293B]">
            👦 <em>Alumno:</em> "Un cuarto es más grande porque el cuatro vale más que el dos."
          </p>
          <p className="text-xs sm:text-sm font-bold text-[#2B5B84]">
            🦉 <em>Sócrates:</em> "¡Tiene lógica que pienses en el 4! Ahora imagina una tarta. Si la partimos en 4 trozos para 4 niños... ¿tu trozo será más grande o más pequeño que si solo la compartes entre tú y tu mejor amigo?"
          </p>
          <p className="text-xs sm:text-sm font-bold text-[#2D8C00]">
            👦 <em>Alumno:</em> "¡Ahhh, es más pequeño! Cuantas más personas, menos tarta para cada uno."
          </p>
        </div>
      </section>

      {/* 4. Caso Práctico 1 */}
      <section id="dialogo-real-algebra" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Scale className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. Caso Práctico 1: Ecuación y Balanza Lógica (6º Primaria)
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Ejercicio: <strong className="text-[#2B5B84] font-mono text-base">2x + 6 = 14</strong>. Observa cómo Sócrates descompone la abstracción algebraica en equilibrio físico:
        </p>

        <div className="space-y-3">
          <div className="p-3.5 bg-white border-2 border-[#2B5B84] rounded-xl flex items-start gap-3">
            <span className="text-xs font-black text-[#2B5B84] shrink-0 mt-0.5">Paso 1</span>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B]">
              <strong>Sócrates:</strong> "Mira la ecuación como una balanza en perfecto equilibrio. A la izquierda tenemos dos cajas misteriosas y seis pesas sueltas. A la derecha, catorce pesas. Si queremos saber cuánto pesa una caja... ¿qué pesas nos molestan primero?"
            </p>
          </div>

          <div className="p-3.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl flex items-start gap-3 ml-4">
            <span className="text-xs font-black text-[#E06F26] shrink-0 mt-0.5">Alumno</span>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B]">
              "Las seis pesas sueltas de la izquierda. ¡Hay que quitarlas!"
            </p>
          </div>

          <div className="p-3.5 bg-white border-2 border-[#2B5B84] rounded-xl flex items-start gap-3">
            <span className="text-xs font-black text-[#2B5B84] shrink-0 mt-0.5">Paso 2</span>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B]">
              <strong>Sócrates:</strong> "¡Brillante deducción! Y para que la balanza no se desequilibre hacia un lado... ¿qué tenemos que hacer en el plato derecho con las catorce pesas?"
            </p>
          </div>

          <div className="p-3.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl flex items-start gap-3 ml-4">
            <span className="text-xs font-black text-[#E06F26] shrink-0 mt-0.5">Alumno</span>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B]">
              "¡Quitar seis también! 14 menos 6 nos deja 8 pesas."
            </p>
          </div>

          <div className="p-3.5 bg-[#EBF8E6] border-2 border-[#38B000] rounded-xl flex items-start gap-3">
            <span className="text-xs font-black text-[#2D8C00] shrink-0 mt-0.5">¡Eureka!</span>
            <p className="text-xs sm:text-sm font-semibold text-[#1E293B]">
              <strong>Sócrates:</strong> "Perfecto. Ahora nos queda: 2x = 8. Dos cajas pesan 8. ¿Cuánto pesa una sola caja? ¿Qué número multiplicado por dos da ocho? ¡x = 4! Lo has descubierto tú solo."
            </p>
          </div>
        </div>
      </section>

      {/* 5. Caso Práctico 2 */}
      <section id="dialogo-real-fracciones" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Brain className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            5. Caso Práctico 2: La Paradoja de las Fracciones (4º Primaria)
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Las fracciones representan la mayor barrera cognitiva en la transición de Primaria porque contradicen la intuición del conteo natural: a mayor número en el denominador, menor es la cantidad real.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Sócrates no enseña <em>"el mínimo común múltiplo"</em> como una receta mágica. Primero modela porciones visuales: trocear pizzas o barras de chocolate. Cuando el niño ve que <span className="font-mono font-bold">2/4</span> ocupa exactamente el mismo espacio que <span className="font-mono font-bold">1/2</span>, la noción de fracción equivalente surge de forma espontánea y permanente.
        </p>
      </section>

      {/* 6. Mentalidad de Crecimiento */}
      <section id="mentalidad-crecimiento" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Heart className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            6. Desterrar la Frustración: Mentalidad de Crecimiento
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          La psicóloga Carol Dweck (Stanford) identificó que los niños con <em>mentalidad fija</em> creen que la inteligencia matemática es innata: "o se te da bien o se te da mal". Ante un ejercicio difícil, se rinden de inmediato para proteger su ego.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          SokraKids entrena una <strong>mentalidad de crecimiento</strong> a través de tres pilares del refuerzo verbal:
        </p>

        <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#475569]">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Elogio de la estrategia, nunca del don:</strong> Sócrates dice <em>"¡Qué buena forma de reorganizar los términos has probado!"</em> en lugar de <em>"Qué listo eres"</em>.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>El poder del "Todavía":</strong> Si el alumno dice <em>"no sé hacer esto"</em>, Sócrates responde con calidez: <em>"No lo sabes hacer todavía, pero vamos a descubrirlo paso a paso"</em>.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Celebración de la persistencia:</strong> Al resolver un problema largo, se reconoce el esfuerzo continuado de haber probado 3 caminos distintos.</span>
          </li>
        </ul>
      </section>
    </MethodologyPageLayout>
  );
};
export default MetodoSocratico;

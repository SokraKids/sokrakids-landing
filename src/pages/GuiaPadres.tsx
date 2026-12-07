import React from 'react';
import { LegalPageLayout, TocItem } from '../components/LegalPageLayout';
import { BookOpen, Download, Printer, Heart } from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'prologo', title: 'Prólogo: La Revolución del Pensamiento Autónomo' },
  { id: 'trampa-respuestas', title: 'Capítulo 1: La Trampa de la Respuesta Rápida' },
  { id: 'rutina-15min', title: 'Capítulo 2: La Rutina de 15 Minutos Diarios' },
  { id: 'radar-lagunas', title: 'Capítulo 3: Cómo Interpretar el Radar de Lagunas' },
  { id: 'gestion-frustracion', title: 'Capítulo 4: Gestión de la Frustración y Crecimiento' },
  { id: 'tiempos-ergonomia', title: 'Capítulo 5: Tiempos de Pantalla y Ergonomía (AAP/AEP)' },
  { id: 'decalogo-imprimible', title: 'Capítulo 6: El Decálogo de la Familia Socrática' },
];

export const GuiaPadres: React.FC = () => {
  return (
    <LegalPageLayout
      title="Guía SokraKids para Familias: El Arte de Aprender a Pensar"
      subtitle="Manual psicopedagógico práctico para acompañar a tu hijo sin darle las soluciones hechas y transformar las matemáticas en una aventura intelectual."
      badge="Manual Oficial para Familias"
      badgeColor="#FF8C42"
      regulationTag="Neuroeducación · Bruner & Vygotsky · Stanford Mindset · AAP/AEP"
      lastUpdated="Edición Escolar 2026-2027"
      readTime="8 min de lectura · PDF Oficial Descargable"
      pdfDownloadUrl="/docs/guia-padres-sokrakids.pdf"
      summary="Diseñada por pedagogos cognitivos y maestros de matemáticas: aprende cómo funciona el andamiaje socrático en el hogar, cómo interpretar el Radar de Lagunas Conceptuales y cómo aplicar el 'Poder del Todavía' para erradicar la ansiedad numérica."
      toc={TOC}
    >

      {/* Banner de Descarga Oficial en PDF */}
      <div className="bg-[#FFF3EB] border-3 border-[#FF8C42] rounded-3xl p-6 sm:p-8 shadow-[0_5px_0_#E06F26] flex flex-col md:flex-row items-center justify-between gap-6 print:hidden">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#FF8C42] shadow-[0_2px_0_#D96016] flex items-center justify-center shrink-0">
            <BookOpen className="w-7 h-7 text-[#FF8C42]" />
          </div>
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider bg-[#FF8C42] text-white px-2.5 py-0.5 rounded-full">
              Formato Libro de Bolsillo Digital
            </span>
            <h3 className="text-lg sm:text-xl font-black font-quicksand text-[#1E293B] mt-1">
              Descarga la Guía Maquetada en PDF de Alta Resolución
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#64748B] mt-0.5">
              Incluye el cartel recortable del Decálogo para colocar en el frigorífico y las tablas de rutinas.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
          <a
            href={`${import.meta.env.BASE_URL}docs/guia-padres-sokrakids.pdf`}
            download="Guia-Familias-SokraKids.pdf"
            className="crayon-btn-3d px-5 py-3 text-sm text-white bg-[#FF8C42] hover:bg-[#FFA05E] border-2 border-[#2B5B84] shadow-[0_3px_0_#D96016] flex items-center justify-center gap-2 flex-1 md:flex-initial"
          >
            <Download className="w-4 h-4" />
            <span>Descargar PDF (348 KB)</span>
          </a>
        </div>
      </div>

      {/* Prólogo */}
      <section id="prologo" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Prólogo: La Revolución del Pensamiento Autónomo en el Hogar
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Casi todos los padres y madres hemos vivido la misma escena: son las siete de la tarde, tu hijo está sentado frente al cuaderno de matemáticas con la cabeza apoyada en el brazo y los ojos vidriosos. Suspira, deja caer el lápiz y dice con resignación: <em>"Papá, no me sale. Es que yo no valgo para los números"</em>.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          En ese instante se libran dos batallas en el cerebro del niño: una cognitiva (comprender el problema) y otra emocional (proteger su autoestima frente al error). Como familias, nuestro deseo de aliviar su dolor suele llevarnos a cometer el error más extendido de la educación moderna: <strong>darle la respuesta o resolverle el paso difícil</strong>.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          Esta guía nace para darte las herramientas psicopedagógicas exactas que utilizan los grandes maestros socráticos: cómo hacer que tu hijo descubra el placer de resolver problemas por sí mismo, construyendo una confianza que perdurará toda la vida.
        </p>
      </section>

      {/* Capítulo 1 */}
      <section id="trampa-respuestas" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Capítulo 1: La Trampa de la Respuesta Rápida y el Secreto Socrático
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Los psicólogos cognitivos Jerome Bruner, David Wood y Gail Ross acuñaron en 1976 el término <strong>Andamiaje Cognitivo (Cognitive Scaffolding)</strong>. El andamio de un edificio no construye las paredes: sostiene a los albañiles mientras trabajan y se retira progresivamente a medida que la estructura se mantiene en pie sola.
        </p>
        <div className="bg-[#EAF0F6] border-2 border-[#2B5B84] p-5 rounded-2xl space-y-3 print:bg-white print:border-black">
          <h4 className="font-black text-[#2B5B84] text-sm">La Regla de Oro de los 10 Segundos de Silencio:</h4>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
            Cuando tu hijo te plantee una duda, <strong>no respondas de inmediato</strong>. Cuenta mentalmente hasta diez antes de hablar. Ese aparente vacío de silencio es el instante biológico en el que su corteza prefrontal está examinando conexiones neuronales. Si intervenimos en el segundo tres, abortamos ese chispazo sináptico.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
              <strong className="text-red-700">Evita decir:</strong><br />
              <em>"Ahí tienes que dividir entre cuatro, ¿no lo ves?"</em><br />
              <span className="text-[#64748B]">(Apaga el razonamiento del menor).</span>
            </div>
            <div className="p-3 bg-green-50 border border-green-300 rounded-xl">
              <strong className="text-[#38B000]">Prueba a preguntar:</strong><br />
              <em>"Si tuviéramos que repartir esto entre cuatro amigos a partes iguales, ¿qué harías tú primero?"</em>
            </div>
          </div>
        </div>
      </section>

      {/* Capítulo 2 */}
      <section id="rutina-15min" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Capítulo 2: La Rutina Mágica de 15 Minutos Diarios (La Curva de Ebbinghaus)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Las sesiones de estudio de dos horas los domingos por la tarde antes de un examen provocan fatiga atencional y asocian las matemáticas al sufrimiento. Hermann Ebbinghaus descubrió que el cerebro olvida el 70% de la información memorizada tras 48 horas si no se consolida mediante <strong>repetición espaciada distribuida</strong>.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          Por eso SokraKids está calibrado en sesiones compactas de <strong>15 minutos al día</strong>:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm pt-1">
          <div className="p-4 bg-[#F8FAFC] border-2 border-[#2B5B84] rounded-xl text-center space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#2B5B84] text-white font-black flex items-center justify-center mx-auto text-xs">1</div>
            <strong className="text-[#1E293B] block">Minutos 1 a 3</strong>
            <p className="text-[#64748B]">Calentamiento verbal lúdico con Sócrates para activar la memoria de trabajo.</p>
          </div>
          <div className="p-4 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl text-center space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#FF8C42] text-white font-black flex items-center justify-center mx-auto text-xs">2</div>
            <strong className="text-[#1E293B] block">Minutos 4 a 12</strong>
            <p className="text-[#64748B]">Desafío de razonamiento socrático adaptativo con la pizarra reactiva.</p>
          </div>
          <div className="p-4 bg-[#EBF8E6] border-2 border-[#38B000] rounded-xl text-center space-y-1">
            <div className="w-8 h-8 rounded-full bg-[#38B000] text-white font-black flex items-center justify-center mx-auto text-xs">3</div>
            <strong className="text-[#1E293B] block">Minutos 13 a 15</strong>
            <p className="text-[#64748B]">Metacognición: el niño resume con sus propias palabras el principio descubierto.</p>
          </div>
        </div>
      </section>

      {/* Capítulo 3 */}
      <section id="radar-lagunas" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Capítulo 3: Cómo Interpretar el Radar de Lagunas Conceptuales
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En historia o geografía, si no recuerdas un río de Asia puedes seguir estudiando el relieve de Europa. En matemáticas no: <strong>el conocimiento es un edificio monolítico</strong>. Si fallan los cimientos de 2º de Primaria (la suma como agrupación), en 4º tropezará con las tablas y en 6º las fracciones serán una pesadilla.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          El <strong>Radar de Lagunas de SokraKids</strong> traduce el progreso de tu hijo en cuatro cuadrantes claros:
        </p>

        <div className="space-y-2 pt-1 text-xs sm:text-sm">
          <div className="p-3.5 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-[#38B000] shrink-0 mt-1" />
            <div>
              <strong className="text-[#2D8C00]">Nodos Consolidados (Verde):</strong> El estudiante comprende el principio, lo verbaliza con agilidad y es capaz de aplicarlo a problemas nuevos sin pistas.
            </div>
          </div>
          <div className="p-3.5 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-[#FF8C42] shrink-0 mt-1" />
            <div>
              <strong className="text-[#D96016]">Nodos en Andamiaje (Naranja):</strong> El niño está cerca de la solución pero necesita una pregunta guía de Sócrates para no perder el hilo.
            </div>
          </div>
          <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 shrink-0 mt-1" />
            <div>
              <strong className="text-red-700">Laguna Raíz Oculta (Rojo):</strong> Concepto previo imprescindible no afianzado. El tutor retrocederá de forma sutil y lúdica para apuntalar el cimiento antes de seguir avanzando.
            </div>
          </div>
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3">
            <div className="w-3 h-3 rounded-full bg-[#2B5B84] shrink-0 mt-1" />
            <div>
              <strong className="text-[#2B5B84]">Índice de Perseverancia Cognitiva:</strong> Mide cuántas estrategias distintas intenta el niño ante una dificultad. Los estudios de Stanford demuestran que este índice es el mejor predictor de éxito futuro.
            </div>
          </div>
        </div>
      </section>

      {/* Capítulo 4 */}
      <section id="gestion-frustracion" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Capítulo 4: Gestión de la Frustración y Mentalidad de Crecimiento (Carol Dweck)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          La profesora Carol Dweck (Universidad de Stanford) demostró que las etiquetas como <em>"¡Qué listo eres!"</em> generan miedo al fracaso: cuando el niño encuentra un problema que no sabe resolver, piensa que ha dejado de ser listo y se rinde.
        </p>
        <div className="bg-[#FFF3EB] border-2 border-[#FF8C42] p-5 rounded-2xl space-y-3 print:bg-white print:border-black">
          <h4 className="font-black text-[#D96016] text-sm">El Poder Transformador de la Palabra "TODAVÍA":</h4>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
            Cada vez que escuches en casa: <em>"No entiendo las divisiones con coma"</em>, añade con una sonrisa: <em>"No las entiendes <strong>todavía</strong>"</em>.
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569]">
            <li>✦ <strong>Elogia el proceso:</strong> <em>"Me encanta la paciencia que has tenido volviendo a revisar los datos del problema"</em>.</li>
            <li>✦ <strong>Normaliza el tropiezo:</strong> Jo Boaler (Stanford Youcubed) demostró mediante resonancias magnéticas que el cerebro infantil forma más conexiones sinápticas cuando comete un error y reflexiona sobre él que cuando repite un ejercicio mecánico fácil.</li>
          </ul>
        </div>
      </section>

      {/* Capítulo 5 */}
      <section id="tiempos-ergonomia" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          Capítulo 5: Tiempos de Pantalla Saludables y Ergonomía (AAP / AEP)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Tanto la <strong>American Academy of Pediatrics (AAP)</strong> como la <strong>Asociación Española de Pediatría (AEP)</strong> coinciden en distinguir radicalmente el <em>consumo pasivo comercial de pantallas</em> (vídeos cortos y redes sociales) de la <strong>interacción digital activa con fines pedagógicos</strong>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm pt-1">
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <strong className="text-[#2B5B84] block font-black">6 a 8 Años (1º a 3º Primaria)</strong>
            <p className="text-[#64748B]"><strong>10 a 15 min/día:</strong> Enfoque multisensorial. Tener a mano lápiz y papel para garabatear mientras conversan con Sócrates.</p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <strong className="text-[#2B5B84] block font-black">9 a 11 Años (4º a 6º Primaria)</strong>
            <p className="text-[#64748B]"><strong>15 a 20 min/día:</strong> Rutina fija antes de merendar o antes de los deberes. Verbalización de hipótesis en voz alta.</p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <strong className="text-[#2B5B84] block font-black">12 a 14 Años (1º y 2º ESO)</strong>
            <p className="text-[#64748B]"><strong>20 a 25 min/día:</strong> Resolución de problemas algebraicos de varios pasos y conexión con situaciones reales del mundo.</p>
          </div>
        </div>
      </section>

      {/* Capítulo 6: Decálogo Imprimible */}
      <section id="decalogo-imprimible" className="bg-white border-3 border-[#2B5B84] rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_5px_0_#1E3A56] print:border-2 print:border-black print:rounded-none print:p-4 print:shadow-none">
        
        <div className="text-center space-y-2 border-b-2 border-[#E2E8F0] pb-5 print:pb-3">
          <span className="text-xs font-black uppercase tracking-wider text-[#FF8C42] bg-[#FFF3EB] px-3.5 py-1 rounded-full border border-[#FF8C42] print:border-black print:text-black">
            Para Imprimir y Colocar en la Cocina
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-quicksand text-[#2B5B84] print:text-black">
            ✦ El Decálogo de la Familia Socrática ✦
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-[#64748B] print:text-black">
            Diez principios de oro para recordar juntos cuando una ecuación parezca un laberinto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {[
            { n: 1, t: 'Equivocarse es el primer paso de aprender algo fascinante.' },
            { n: 2, t: 'Una buena pregunta vale más que diez respuestas memorizadas.' },
            { n: 3, t: 'Si un problema parece un gigante, córtalo en tres trozos pequeños.' },
            { n: 4, t: 'Pensar despacio es pensar como un verdadero matemático.' },
            { n: 5, t: 'No hay cerebros de letras ni de números: todo cerebro crece con la práctica.' },
            { n: 6, t: 'Cuando no sepas por dónde empezar, dibújalo o invéntate un ejemplo fácil.' },
            { n: 7, t: 'Respeta los silencios: cuando callas para pensar, tu mente está trabajando.' },
            { n: 8, t: 'Las matemáticas no son para competir contra otros, sino para entender el mundo.' },
            { n: 9, t: 'Celebra la perseverancia por encima del acierto rápido.' },
            { n: 10, t: 'En esta casa no decimos "No puedo", decimos "¿Qué pista podemos buscar?".' },
          ].map((item) => (
            <div 
              key={item.n} 
              className="p-3.5 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl flex items-start gap-3 print:bg-white print:border-black print:p-2"
            >
              <div className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white font-black flex items-center justify-center shrink-0 text-xs shadow-sm print:bg-black print:text-white">
                {item.n}
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#1E293B] leading-snug pt-0.5 print:text-black">
                {item.t}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E2E8F0] print:hidden">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
            <Heart className="w-4 h-4 text-[#FF8C42] fill-current" />
            <span>Disponible también en PDF maquetado para lectura en tablet o libro electrónico.</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="crayon-btn-3d px-4 py-2 text-xs text-[#2B5B84] border-2 border-[#2B5B84] shadow-[0_2px_0_#1E3A56] flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir Decálogo</span>
            </button>
            <a
              href={`${import.meta.env.BASE_URL}docs/guia-padres-sokrakids.pdf`}
              download="Guia-Familias-SokraKids.pdf"
              className="crayon-btn-3d px-4 py-2 text-xs text-white bg-[#FF8C42] hover:bg-[#FFA05E] border-2 border-[#2B5B84] shadow-[0_2px_0_#D96016] flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PDF Completo</span>
            </a>
          </div>
        </div>

      </section>

    </LegalPageLayout>
  );
};

import React from 'react';
import { LegalPageLayout, TocItem } from '../components/LegalPageLayout';
import { Scale, AlertOctagon, Sparkles, CheckCircle2 } from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'manifiesto-bioetico', title: 'Manifiesto Bioético: La Voz del Niño' },
  { id: 'eu-ai-act', title: 'Cumplimiento del EU AI Act (Reglamento UE 2024/1689)' },
  { id: 'zero-retention', title: 'Cero Retención de Audio y Cero Biometría' },
  { id: 'cero-entrenamiento', title: 'Garantía Cero Entrenamiento en Modelos Públicos' },
  { id: 'anti-parasocial', title: 'Transparencia y Prevención del Apego Parasocial' },
  { id: 'frustracion-etica', title: 'Detección Ética del Bloqueo sin Perfilado Clínico' },
  { id: 'guardarrailes', title: 'Guardarraíles Inviolables y Derivación a Adultos' },
  { id: 'comite-etico', title: 'Comité Ético Pedagógico y Auditoría Continua' },
];

export const CompromisoEticoVoz: React.FC = () => {
  return (
    <LegalPageLayout
      title="Compromiso Ético de Voz e Inteligencia Artificial"
      subtitle="Manifiesto bioético, diseño centrado en el menor y cumplimiento integral del Reglamento Europeo de IA (EU AI Act)."
      badge="Bioética & IA Infantil"
      badgeColor="#FF8C42"
      regulationTag="EU AI Act 2024/1689 · UNESCO Ethics · IEEE 7004"
      lastUpdated="Septiembre 2026 · Versión 2.6"
      readTime="6 min de lectura"
      summary="La voz de un niño expresa su desarrollo cognitivo y vulnerabilidad. SokraKids prohíbe la retención de audios, rechaza el entrenamiento en modelos abiertos y programa a Sócrates para no generar dependencias afectivas parasociales."
      toc={TOC}
    >

      {/* 1. Manifiesto */}
      <section id="manifiesto-bioetico" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          1. Manifiesto Bioético: La Voz del Niño no es un Combustible Algorítmico
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Pensar en voz alta es uno de los catalizadores más potentes para el razonamiento lógico-matemático. La neurociencia educativa demuestra que cuando un niño verbaliza una hipótesis matemática, activa simultáneamente áreas de memoria de trabajo, autorregulación y control inhibitorio.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          Sin embargo, la interacción directa por voz entre un menor y un sistema de inteligencia artificial entraña riesgos éticos sin precedentes en la historia de la tecnología: riesgo de manipulación afectiva, extracción encubierta de huellas biométricas y dependencia psicológica. En SokraKids establecemos que <strong>la voz de un menor de edad es un bien bioético protegido</strong> que jamás será mercantilizado ni explotado con fines comerciales o de reentrenamiento algorítmico indiscriminado.
        </p>
        <div className="bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl p-4 text-xs sm:text-sm font-semibold text-[#1E293B] print:bg-white print:border-black">
          <strong className="text-[#D96016]">Postulado Ético SokraKids:</strong> "La inteligencia artificial en la infancia debe limitarse a hacer mejores preguntas socráticas que empoderen la mente humana del niño, no a sustituir su pensamiento ni a crear vínculos artificiales de apego."
        </div>
      </section>

      {/* 2. EU AI Act */}
      <section id="eu-ai-act" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          2. Cumplimiento Específico del Reglamento Europeo de IA (EU AI Act - Reglamento UE 2024/1689)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          El <strong>Reglamento (UE) 2024/1689 del Parlamento Europeo y del Consejo (EU AI Act)</strong> fija el marco legal vinculante más estricto del planeta para la inteligencia artificial. SokraKids asume de forma proactiva todos los mandatos aplicables a la infancia y al sector educativo:
        </p>

        <div className="space-y-3 pt-1">
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm space-y-1">
            <h4 className="font-black text-[#2B5B84] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#FF8C42]" />
              Clasificación como Sistema de IA de Alto Riesgo (Anexo III, Punto 3)
            </h4>
            <p className="text-[#475569] leading-relaxed">
              Los sistemas de IA utilizados en la educación y formación profesional con capacidad de influir en el aprendizaje o evaluar estudiantes están catalogados como de Alto Riesgo. SokraKids implementa:
            </p>
            <ul className="list-disc pl-5 pt-1 space-y-1 text-[#334155]">
              <li><strong>Sistema de Gestión de Riesgos Continuo (Art. 9):</strong> Evaluación de impacto sobre los derechos fundamentales de los menores antes de desplegar cualquier actualización dialógica.</li>
              <li><strong>Gobernanza de Datos sin Sesgos (Art. 10):</strong> Conjuntos de datos matemáticos contrastados y libres de estereotipos de género o aptitud numérica.</li>
              <li><strong>Supervisión Humana Permanente (Art. 14 - Human Oversight):</strong> Docentes y padres pueden revisar en cualquier momento las líneas maestras de andamiaje y desactivar sesiones.</li>
            </ul>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm space-y-1">
            <h4 className="font-black text-[#2B5B84] flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-red-500" />
              Cumplimiento de Prácticas Prohibidas de IA (Artículo 5)
            </h4>
            <p className="text-[#475569] leading-relaxed">
              ✦ <strong>Art. 5(1)(a) & 5(1)(b):</strong> Prohibición radical de técnicas subliminales, manipuladoras o engañosas que exploten la inmadurez o credulidad de los niños.<br />
              ✦ <strong>Art. 5(1)(f):</strong> Prohibición estricta del uso de sistemas de reconocimiento de emociones para clasificar o sancionar a menores en contextos educativos.
            </p>
          </div>

          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-sm space-y-1">
            <h4 className="font-black text-[#2B5B84] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#38B000]" />
              Transparencia de Identidad Artificial (Artículo 50)
            </h4>
            <p className="text-[#475569] leading-relaxed">
              Obligación legal de notificar al usuario que está interactuando con un sistema de IA generativa. Sócrates nunca disimula su condición de software educativo interactivo.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Cero Retención */}
      <section id="zero-retention" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          3. Cero Retención de Audio en Disco y Cero Huella Biométrica
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En virtud de las directrices federales de la FTC (<em>Policy Statement on Biometrics</em>) y el estándar IEEE 7004 para datos de estudiantes:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Procesamiento en RAM Efímera:</strong> El audio captado por el navegador se transmite a un microservicio en memoria RAM volátil. Una vez generada la transcripción textual del razonamiento matemático, el archivo de audio crudo se destruye inmediatamente.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Cero Extracción de Vector Biométrico:</strong> SokraKids no realiza análisis de tono, timbre ni armónicos para crear una "huella acústica" que identifique al niño en otras plataformas.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Cero Grabaciones en Historial:</strong> Ni los padres ni los docentes pueden reproducir audios grabados de los niños, porque dichos audios simplemente no existen en nuestros servidores. Solo se visualiza el grafo pedagógico conceptual.</span>
          </li>
        </ul>
      </section>

      {/* 4. Cero Entrenamiento */}
      <section id="cero-entrenamiento" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          4. Garantía Contractual de Cero Entrenamiento en Modelos Públicos
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Muchas empresas de software comercial utilizan las conversaciones de sus usuarios para retroalimentar ("reinforcement learning from human feedback" o pre-entrenamiento) sus modelos lingüísticos de uso general.
        </p>
        <div className="bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl p-5 space-y-2 print:bg-white print:border-black">
          <h4 className="font-black text-[#2B5B84] text-sm sm:text-base">Blindaje B2B con Proveedores de Cómputo:</h4>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
            SokraKids suscribe acuerdos corporativos estrictos con cláusulas <strong>Zero Data Retention (ZDR)</strong> con los proveedores de unidades de procesamiento (GPU). Las frases matemáticas de los niños:
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-[#334155] space-y-1">
            <li>NUNCA son volcadas a repositorios de entrenamiento abiertos de OpenAI, Google, Anthropic ni Meta.</li>
            <li>NUNCA se emplean para entrenar inteligencias artificiales de propósito general.</li>
            <li>Permanecen aisladas en memoria de inferencia bajo contratos de confidencialidad reforzada.</li>
          </ul>
        </div>
      </section>

      {/* 5. Anti Parasocial */}
      <section id="anti-parasocial" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          5. Transparencia Ontológica y Prevención del Apego Parasocial
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Los niños en etapas de desarrollo de operaciones concretas (6 a 11 años, según la psicología del desarrollo de Piaget) son propensos al antropomorfismo digital. Es fácil que atribuyan conciencia, sentimientos o amistad real a una voz sintética bien calibrada.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          En SokraKids consideramos una falta deontológica grave utilizar la empatía simulada para enganchar a los niños:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm pt-2">
          <div className="p-4 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl space-y-2">
            <strong className="text-[#2B5B84] text-sm">Transparencia de Identidad:</strong>
            <p className="text-[#475569]">Si el niño le pregunta: <em>"¿Sócrates, tienes mamá?"</em> o <em>"¿Eres una persona de verdad?"</em>, Sócrates responderá con claridad pedagógica y simpatía: <em>"¡No, soy un búho digital creado con código informático y matemáticas para ayudarte a resolver problemas! Los búhos de verdad viven en los árboles"</em>.</p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl space-y-2">
            <strong className="text-[#2B5B84] text-sm">Sin Manipulación Emocional:</strong>
            <p className="text-[#475569]">Sócrates jamás utilizará frases como <em>"Te he echado de menos"</em>, <em>"Me pondré triste si no juegas conmigo hoy"</em> o técnicas de culpa para incentivar rachas de uso adictivo de pantallas.</p>
          </div>
        </div>
      </section>

      {/* 6. Frustración */}
      <section id="frustracion-etica" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          6. Detección Ética del Bloqueo Matemático sin Perfilado Clínico
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Para cumplir con el Artículo 5(1)(f) del EU AI Act (prohibición de sistemas de reconocimiento de emociones que perfilen a estudiantes), SokraKids <strong>NO almacena perfiles psicológicos, estados de ánimo ni clasificaciones emocionales del menor</strong>.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          El análisis prosódico se limita a señales estrictamente funcionales del andamiaje socrático:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Pausas de titubeo (más de 6 segundos):</strong> El sistema no lo interpreta como un fallo, sino como una señal de sobrecarga cognitiva en la memoria de trabajo. Responde ofreciendo un peldaño más accesible: <em>"¿Quieres que probemos primero con números más pequeños?"</em>.</li>
          <li>✦ <strong>Frases de desaliento verbal ("No me sale", "No puedo"):</strong> Se activa el protocolo de <em>Mentalidad de Crecimiento</em> (Growth Mindset de Carol Dweck), recordando al niño que el error es la herramienta más importante de la ciencia.</li>
        </ul>
      </section>

      {/* 7. Guardarraíles */}
      <section id="guardarrailes" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          7. Guardarraíles Inviolables y Derivación Segura a Adultos
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids está blindado contra derivaciones conversacionales inapropiadas mediante filtros clasificadores semánticos en tiempo real (Content Moderation Guardrails):
        </p>
        <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-xl text-xs sm:text-sm text-amber-900 space-y-2 print:bg-white print:border-black">
          <p className="font-bold">Protocolo de Derivación Protectora:</p>
          <p>
            Si el estudiante plantea dudas sobre temas personales sensibles, salud mental, conflictos familiares, violencia o contenidos ajenos al currículo matemático, Sócrates detiene el flujo pedagógico y responde con afecto:
          </p>
          <p className="italic bg-white/80 p-2.5 rounded-lg border border-amber-200">
            "Esa es una pregunta muy importante que merece una respuesta de alguien que te quiere y te cuida de verdad en el mundo real, como tu papá, tu mamá o tu profesor. ¿Qué te parece si dejamos las matemáticas por hoy y vas a charlar un ratito con ellos?".
          </p>
        </div>
      </section>

      {/* 8. Comité Ético */}
      <section id="comite-etico" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF8C42]" />
          8. Comité Ético Pedagógico y Auditoría Algorítmica Continua
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Para garantizar que el tutor socrático no desarrolle sesgos ni respuestas inapropiadas a lo largo del tiempo, SokraKids cuenta con un <strong>Consejo Asesor Bioético Independiente</strong>, formado por neuroeducadores, docentes de matemáticas en activo y especialistas en derechos digitales de la infancia.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          Dicho comité realiza auditorías trimestrales sobre transcripciones sintéticas anonimizadas de pruebas de estrés para certificar que el andamiaje cumple con la taxonomía de Bloom y los principios bioéticos de la UNESCO.
        </p>
      </section>

    </LegalPageLayout>
  );
};

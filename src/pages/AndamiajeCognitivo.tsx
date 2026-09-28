import React from 'react';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { 
  Layers, 
  Brain, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp, 
  Zap,
  Target
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'teoria-vygotsky', title: 'Fundamento Teórico: Lev Vygotsky y Jerome Bruner' },
  { id: 'zona-desarrollo-proximo', title: 'La Zona de Desarrollo Próximo (ZDP) en la IA' },
  { id: 'los-5-niveles-andamiaje', title: 'La Escala de 5 Niveles de Andamiaje en SokraKids' },
  { id: 'el-fading-retirada', title: 'El "Fading": Retiro Gradual del Andamio hacia la Autonomía' },
  { id: 'guardrails-arquitectura', title: 'Guardrails Técnicos: Por Qué el Andamio Nunca Regala Respuestas' },
  { id: 'impacto-aulas', title: 'Transferencia al Aula y Seguridad ante Exámenes' },
];

export const AndamiajeCognitivo: React.FC = () => {
  return (
    <MethodologyPageLayout
      title="Andamiaje Cognitivo en Matemáticas"
      subtitle="La ciencia de construir puentes temporales entre lo que el niño sabe hoy y lo que es capaz de descubrir con la guía adecuada (Zona de Desarrollo Próximo de Vygotsky)."
      badge="Psicología del Aprendizaje"
      badgeColor="#38B000"
      pillarTag="Andamiaje Adaptativo"
      targetAge="6 a 14 Años"
      readTime="6 min"
      summary="El andamiaje cognitivo (*scaffolding*) es la estructura temporal de ayuda que Sócrates presta al alumno en el momento exacto en que se bloquea. A medida que el niño asimila la deducción, el andamio se retira progresivamente (*fading*) para que vuele en solitario ante cualquier examen escolar."
      toc={TOC}
      prevPage={{ path: '/metodo-socratico', label: 'Método Socrático' }}
      nextPage={{ path: '/simulador-voz', label: 'Simulador de Voz' }}
    >
      {/* 1. Vygotsky y Bruner */}
      <section id="teoria-vygotsky" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Brain className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. Fundamento Teórico: Lev Vygotsky y Jerome Bruner
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En la década de 1970, el psicólogo cognitivo Jerome Bruner acuñó el término <strong>andamiaje</strong> (<em>scaffolding</em>) inspirándose en las ideas del célebre psicólogo Lev Vygotsky sobre cómo aprenden los seres humanos:
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Al igual que los obreros levantan un andamio de madera para construir un edificio que aún no se sostiene solo, el educador proporciona <strong>apoyos conceptuales temporales</strong>. Una vez que la estructura mental del niño está consolidada, el andamio se desmonta por completo sin dejar rastro de dependencia.
        </p>

        <div className="crayon-card p-6 bg-white space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-[#38B000]">
            La Diferencia Clave con una Aplicación Convencional
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[#1E293B] leading-relaxed">
            Una app tradicional o un bot genérico de chat entrega la pared ya levantada (la solución final). SokraKids le enseña al niño a colocar los ladrillos uno a uno, sosteniendo la plomada hasta que la pared se mantiene erguida por sí misma.
          </p>
        </div>
      </section>

      {/* 2. ZDP */}
      <section id="zona-desarrollo-proximo" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Target className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. La Zona de Desarrollo Próximo (ZDP) en la IA
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Vygotsky definió la <strong>Zona de Desarrollo Próximo (ZDP)</strong> como la distancia entre lo que el estudiante puede resolver de forma completamente autónoma y lo que puede alcanzar con la guía experta de un tutor.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-white border-2 border-[#D0DBE5] rounded-2xl text-center">
            <span className="text-xs font-black text-[#64748B] uppercase">Zona 1</span>
            <h4 className="text-base font-black font-quicksand text-[#1E293B] mt-1 mb-1">Zona de Confort</h4>
            <p className="text-xs text-[#64748B]">
              Ejercicios que ya domina sin pensar. Cero reto mental; conduce al aburrimiento y a la desmotivación.
            </p>
          </div>

          <div className="p-4 bg-[#EBF8E6] border-2 border-[#38B000] rounded-2xl text-center shadow-[0_3px_0_#2D8C00]">
            <span className="text-xs font-black text-[#2D8C00] uppercase">Zona 2 (ZDP)</span>
            <h4 className="text-base font-black font-quicksand text-[#1E293B] mt-1 mb-1">Zona Socrática Sokra</h4>
            <p className="text-xs font-bold text-[#1E293B]">
              El ejercicio es desafiante, pero alcanzable gracias a las micro-preguntas. El cerebro aprende al máximo.
            </p>
          </div>

          <div className="p-4 bg-white border-2 border-[#E06F26] rounded-2xl text-center">
            <span className="text-xs font-black text-[#E06F26] uppercase">Zona 3</span>
            <h4 className="text-base font-black font-quicksand text-[#1E293B] mt-1 mb-1">Zona de Frustración</h4>
            <p className="text-xs text-[#64748B]">
              Demasiado complejo para su base actual. Genera ansiedad y bloqueo emocional hacia las matemáticas.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Los 5 niveles de andamiaje */}
      <section id="los-5-niveles-andamiaje" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Layers className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. La Escala de 5 Niveles de Andamiaje en SokraKids
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cuando un alumno titubea o se atasca, el sistema de SokraKids dosifica el andamio subiendo peldaños con delicadeza milimétrica:
        </p>

        <div className="space-y-3">
          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl flex items-start gap-3 shadow-[0_2px_0_#1E3A56]">
            <span className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-black text-xs shrink-0">
              1
            </span>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Reorientación de la Atención</h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Sócrates enfoca la mirada: <em>"Mira el término constante (+4). ¿Está sumando o multiplicando?"</em>.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl flex items-start gap-3 shadow-[0_2px_0_#1E3A56]">
            <span className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-black text-xs shrink-0">
              2
            </span>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Activación de la Metáfora Visual</h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                La pizarra matemática transforma la ecuación en una balanza con dos platos nivelados.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white border-2 border-[#FF8C42] rounded-2xl flex items-start gap-3 shadow-[0_2px_0_#D96016]">
            <span className="w-7 h-7 rounded-xl bg-[#FF8C42] text-white flex items-center justify-center font-black text-xs shrink-0">
              3
            </span>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Descomposición en Sub-Objetivos</h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Si el problema tiene 3 pasos algebraicos, Sócrates olvida temporalmente el paso 2 y 3 para resolver exclusivamente el paso 1.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white border-2 border-[#FF8C42] rounded-2xl flex items-start gap-3 shadow-[0_2px_0_#D96016]">
            <span className="w-7 h-7 rounded-xl bg-[#FF8C42] text-white flex items-center justify-center font-black text-xs shrink-0">
              4
            </span>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B]">Reducción al Caso Simple</h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Si los números grandes intimidan al alumno (ej. 347 × 12), Sócrates traslada la duda a un micro-caso equivalente: <em>"¿Y si fuera 30 × 10?"</em>.
              </p>
            </div>
          </div>

          <div className="p-4 bg-[#EBF8E6] border-2 border-[#38B000] rounded-2xl flex items-start gap-3 shadow-[0_2px_0_#2D8C00]">
            <span className="w-7 h-7 rounded-xl bg-[#38B000] text-white flex items-center justify-center font-black text-xs shrink-0">
              5
            </span>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#2D8C00]">Transferencia Autónoma</h4>
              <p className="text-xs font-bold text-[#1E293B] mt-0.5">
                Tras resolver el ejercicio con andamio, Sócrates propone una pequeña variante inmediata sin ninguna pista para consolidar el dominio independiente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Fading */}
      <section id="el-fading-retirada" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <TrendingUp className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. El "Fading": Retiro Gradual del Andamio hacia la Autonomía
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          El mayor riesgo de cualquier tutoría (humana o con IA) es crear una relación de dependencia donde el niño solo trabaje si alguien está a su lado dictándole el camino.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En SokraKids aplicamos el principio de <em>fading</em> adaptativo: a medida que el alumno acumula aciertos en un área (por ejemplo, despeje de sumas), Sócrates reduce progresivamente la longitud de sus intervenciones, pasando de 3 frases guiadas a un simple asentimiento silente de confirmación: <em>"Adelante, tú sabes el siguiente paso"</em>.
        </p>
      </section>

      {/* 5. Guardrails */}
      <section id="guardrails-arquitectura" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            5. Guardrails Técnicos: Por Qué el Andamio Nunca Regala Respuestas
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En los modelos LLM estándar, basta con que un niño insista con un <em>"dime la respuesta que tengo prisa"</em> o <em>"resuélvelo tú"</em> para que el sistema claudique y entregue la solución.
        </p>

        <div className="p-5 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#2B5B84]">
            <Zap className="w-4 h-4 text-[#FF8C42]" /> Barreras Infranqueables por Software
          </div>
          <p className="text-xs sm:text-sm font-semibold text-[#475569] leading-relaxed">
            En SokraKids, la arquitectura del agente conversacional analiza sintácticamente el output del modelo antes de enviarlo al audio stream. Si el sistema detecta que la respuesta contiene el resultado numérico directo sin que el niño lo haya deducido previamente, el turno se aborta de inmediato y se sustituye por una invitación socrática a reflexionar sobre el paso previo.
          </p>
        </div>
      </section>

      {/* 6. Impacto en el aula */}
      <section id="impacto-aulas" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            6. Transferencia al Aula y Seguridad ante Exámenes
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          El objetivo final de SokraKids no es que el niño use nuestra aplicación durante horas cada día, sino exactamente lo contrario: <strong>que desarrolle un tutor socrático interiorizado</strong>.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Cuando el alumno se enfrenta a un examen escolar presencial con papel y bolígrafo, ante el primer ejercicio difícil, no se paraliza. Recuerda la voz de Sócrates y se hace a sí mismo las preguntas clave: <em>"¿Qué término puedo simplificar primero? ¿Qué operación deshace esta multiplicación?"</em>. Esa es la verdadera victoria del andamiaje cognitivo.
        </p>
      </section>
    </MethodologyPageLayout>
  );
};
export default AndamiajeCognitivo;

import React from 'react';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { InteractiveVoiceSimulator } from '../components/InteractiveVoiceSimulator';
import { 
  Mic, 
  Volume2, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Timer
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'simulador-en-vivo', title: 'Simulador Interactivo en Vivo' },
  { id: 'pipeline-audio-infantil', title: 'Pipeline de Audio Especializado en la Voz Infantil' },
  { id: 'sin-teclado', title: 'Por Qué Eliminamos el Teclado: Cero Fricción Simbólica' },
  { id: 'vad-pausas-reflexivas', title: 'Detección VAD Adaptativa: El Silencio es Tiempo de Pensar' },
  { id: 'sintesis-pedagogica', title: 'Síntesis de Voz con Entonación y Calidez Pedagógica' },
  { id: 'privacidad-audio', title: 'Privacidad Estricta del Procesamiento de Audio' },
];

export const SimuladorVoz: React.FC = () => {
  return (
    <MethodologyPageLayout
      title="Simulador y Pipeline de Voz en Tiempo Real"
      subtitle="La tecnología de audio bidireccional diseñada para escuchar, esperar y orientar el razonamiento espontáneo de los niños sin necesidad de teclado ni pantallas complejas."
      badge="Tecnología de Audio"
      badgeColor="#FF8C42"
      pillarTag="Pipeline de Voz 100% Natural"
      targetAge="6 a 14 Años"
      readTime="5 min"
      summary="El aprendizaje matemático florece cuando el niño puede hablar con naturalidad. Nuestro pipeline de voz integra STT ajustado al timbre infantil, detección de pausas reflexivas para no interrumpir el pensamiento del alumno y síntesis de voz con calidez socrática."
      toc={TOC}
      prevPage={{ path: '/andamiaje-cognitivo', label: 'Andamiaje Cognitivo' }}
      nextPage={{ path: '/curriculum-edades', label: 'Currículum por Edades' }}
    >
      {/* 1. Simulador en Vivo */}
      <section id="simulador-en-vivo" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Mic className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. Simulador Interactivo en Vivo
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Prueba a continuación la experiencia real de una sesión con Sócrates. Elige entre Álgebra o Fracciones y pulsa para escuchar la interacción por voz en tiempo real con Web Speech API:
        </p>

        {/* Embebido directo del componente interactivo de simulador */}
        <div className="border-2 border-[#D0DBE5] rounded-3xl overflow-hidden bg-[#F8F9FA] p-2 sm:p-4">
          <InteractiveVoiceSimulator />
        </div>
      </section>

      {/* 2. Pipeline de Audio */}
      <section id="pipeline-audio-infantil" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Cpu className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. Pipeline de Audio Especializado en la Voz Infantil
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Los motores comerciales de reconocimiento de voz (STT) como Siri o Alexa están calibrados con voces adultas y sufren tasas de error superiores al 35% al procesar la voz de niños de 6 a 12 años, caracterizada por formantes más agudos, ritmo irregular y vacilaciones continuas.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          SokraKids implementa modelos acústicos neuronales adaptados al tono infantil, capaces de comprender expresiones coloquiales como <em>"esto lo paso al otro lado restando"</em> o <em>"la pizza tiene que tener cuatro pedazos iguales"</em> y traducirlas a representaciones semánticas matemáticas precisas.
        </p>
      </section>

      {/* 3. Por qué no hay teclado */}
      <section id="sin-teclado" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. Por Qué Eliminamos el Teclado: Cero Fricción Simbólica
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En un teclado estándar o en un teclado virtual en pantalla, introducir una raíz cuadrada, una barra de fracción o una incógnita con subíndice requiere navegar por múltiples submenús de símbolos.
        </p>

        <div className="crayon-card p-6 bg-white space-y-3">
          <h3 className="text-base font-black font-quicksand text-[#1E293B]">
            La Carga Cognitiva Extraña (Sweller, 1988)
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[#64748B] leading-relaxed">
            La teoría de la carga cognitiva de John Sweller demuestra que cuando la interfaz exige atención mecánica (buscar la tecla de la barra de división), el cerebro del alumno se queda sin recursos para la <em>carga germana</em>: la deducción matemática real. Al hablar libremente, la interfaz desaparece por completo.
          </p>
        </div>
      </section>

      {/* 4. VAD Adaptativa */}
      <section id="vad-pausas-reflexivas" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Timer className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. Detección VAD Adaptativa: El Silencio es Tiempo de Pensar
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En las llamadas telefónicas o en los asistentes de voz habituales, un silencio de 1.5 segundos hace que el bot interprete que el usuario ha terminado de hablar y corte la frase.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En matemáticas, <strong>el silencio de un niño no es ausencia de sonido: es reflexión activa</strong>. El módulo VAD (<em>Voice Activity Detection</em>) de SokraKids distingue entre un final de intervención y una pausa de cálculo mental, otorgando al alumno hasta 5 segundos de silencio tranquilo con micro-animaciones de Sócrates pensando para transmitir serenidad.
        </p>
      </section>

      {/* 5. Síntesis Pedagógica */}
      <section id="sintesis-pedagogica" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Volume2 className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            5. Síntesis de Voz con Entonación y Calidez Pedagógica
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          La voz de Sócrates no suena a asistente robótico. Emplea un modelo TTS neuronal con entonación empática, cadencia ligeramente pausada (0.95x de velocidad) y subidas de tono al celebrar un acierto. Cada pregunta suena como la de un abuelo sabio o un maestro vocacional que disfruta viendo aprender a su alumno.
        </p>
      </section>

      {/* 6. Privacidad */}
      <section id="privacidad-audio" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            6. Privacidad Estricta del Procesamiento de Audio
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          El audio de las conversaciones nunca se graba en disco duro permanente ni se utiliza para entrenar inteligencias artificiales externas. Se procesa en memoria volátil exclusivamente durante los segundos de la deducción y se destruye de inmediato.
        </p>
      </section>
    </MethodologyPageLayout>
  );
};
export default SimuladorVoz;

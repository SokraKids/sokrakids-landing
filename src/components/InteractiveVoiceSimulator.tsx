import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Play, RefreshCw, Check, HelpCircle } from 'lucide-react';
import katex from 'katex';
import { Socrates } from './Socrates';

/**
 * Componente para renderizar fórmulas matemáticas usando KaTeX
 */
export const KatexFormula: React.FC<{ formula: string; className?: string }> = ({ formula, className = '' }) => {
  const renderedHtml = useMemo(() => {
    try {
      return katex.renderToString(formula, {
        throwOnError: false,
        displayMode: false,
      });
    } catch {
      return formula;
    }
  }, [formula]);

  return (
    <span
      className={`inline-flex items-center text-sm font-bold ${className}`}
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};

interface DialogueStep {
  speaker: 'sokra' | 'student';
  text: string;
  mathFormula?: string;
  audioSpeech: string;
  hint?: string;
}

interface Scenario {
  id: string;
  title: string;
  category: string;
  equationDisplay: string;
  equationLatex: string;
  description: string;
  steps: DialogueStep[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'algebra',
    title: 'Despejar una incógnita',
    category: 'Álgebra de 5º y 6º',
    equationDisplay: '2x + 6 = 14',
    equationLatex: '2x + 6 = 14',
    description: 'Aprende qué operación deshace la suma antes de dividir.',
    steps: [
      {
        speaker: 'student',
        text: '¡Hola Sokra! Tengo que resolver 2x + 6 = 14 y no sé por dónde empezar.',
        mathFormula: '2x + 6 = 14',
        audioSpeech: 'Tengo que resolver dos equis más seis igual a catorce y no sé por dónde empezar.',
      },
      {
        speaker: 'sokra',
        text: '¡Hola, explorador! Mira la ecuación con atención: tenemos un término con la x y un número constante sumando. Si queremos dejar a la x sola, ¿qué número deberíamos quitar primero?',
        mathFormula: '2x + 6 = 14',
        audioSpeech: '¡Hola, explorador! Mira la ecuación con atención. Si queremos dejar a la equis sola, ¿qué número deberíamos quitar primero?',
        hint: 'Fíjate en el número 6 que está sumando.',
      },
      {
        speaker: 'student',
        text: '¡El número 6! ¿Podemos restarlo?',
        mathFormula: '- 6',
        audioSpeech: 'El número seis. ¿Podemos restarlo?',
      },
      {
        speaker: 'sokra',
        text: '¡Brillante deducción! Y para mantener la balanza en perfecto equilibrio, si restamos 6 a la izquierda, ¿qué debemos hacer en la derecha con el 14?',
        mathFormula: '2x = 14 - 6',
        audioSpeech: '¡Brillante deducción! Y para mantener la balanza en equilibrio, si restamos seis a la izquierda, ¿qué debemos hacer en la derecha con el catorce?',
        hint: 'Recuerda que una ecuación es como una balanza.',
      },
      {
        speaker: 'student',
        text: '¡Restar 6 también! Catorce menos seis son 8.',
        mathFormula: '2x = 8',
        audioSpeech: 'Restar seis también. Catorce menos seis son ocho.',
      },
      {
        speaker: 'sokra',
        text: '¡Exacto! Ahora tenemos 2x = 8. Dos por algún número nos da 8. ¿Qué número multiplicado por 2 da 8?',
        mathFormula: '2x = 8 \\implies x = 4',
        audioSpeech: '¡Exacto! Ahora tenemos dos equis igual a ocho. ¿Qué número multiplicado por dos da ocho?',
      },
    ],
  },
  {
    id: 'fractions',
    title: 'Comparar Fracciones',
    category: 'Fracciones Intuitivas',
    equationDisplay: '1/2 > 1/4',
    equationLatex: '\\frac{1}{2} > \\frac{1}{4}',
    description: 'Por qué 1/2 es mayor que 1/4 aunque el 4 sea un número mayor.',
    steps: [
      {
        speaker: 'student',
        text: 'Sokra, ¿por qué un cuarto no es más grande que un medio si el cuatro es más grande que el dos?',
        mathFormula: '\\frac{1}{4} \\text{ vs } \\frac{1}{2}',
        audioSpeech: 'Sokra, ¿por qué un cuarto no es más grande que un medio si el cuatro es más grande que el dos?',
      },
      {
        speaker: 'sokra',
        text: '¡Esa es una de las mejores preguntas de las matemáticas! Imagina una pizza deliciosa. Si la compartes solo entre tú y un amigo (2 personas), ¿el trozo es grande o pequeño?',
        mathFormula: '\\frac{1}{2} \\text{ de pizza}',
        audioSpeech: '¡Esa es una de las mejores preguntas! Imagina una pizza. Si la compartes solo entre tú y un amigo, ¿el trozo es grande o pequeño?',
      },
      {
        speaker: 'student',
        text: '¡Es la mitad entera de la pizza, es un trozo enorme!',
        mathFormula: '\\frac{1}{2} \\text{ (mitad)}',
        audioSpeech: 'Es la mitad entera de la pizza, es un trozo enorme.',
      },
      {
        speaker: 'sokra',
        text: '¡Muy bien! Ahora imagina que llegan 2 amigos más y tenéis que repartir la misma pizza entre 4 niños. ¿Tu trozo será más grande o más pequeño que antes?',
        mathFormula: '\\frac{1}{4} < \\frac{1}{2}',
        audioSpeech: 'Ahora imagina que tenéis que repartir la misma pizza entre cuatro niños. ¿Tu trozo será más grande o más pequeño?',
      },
      {
        speaker: 'student',
        text: '¡Ahhh! Es más pequeño porque hay que cortar más trozos. ¡Por eso un medio es mayor que un cuarto!',
        mathFormula: '\\frac{1}{2} > \\frac{1}{4}',
        audioSpeech: 'Es más pequeño porque hay que cortar más trozos. Por eso un medio es mayor que un cuarto.',
      },
    ],
  },
];

export const InteractiveVoiceSimulator: React.FC = () => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isSpeakingVoice, setIsSpeakingVoice] = useState(false);

  const scenario = SCENARIOS[selectedScenarioIndex];
  const currentStep = scenario.steps[currentStepIndex];

  // Reproducir voz socrática usando la Web Speech API del navegador
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.95; // Un poco más pausada para tono pedagógico
      utterance.pitch = 1.1; // Tono más cálido y accesible
      
      utterance.onstart = () => setIsSpeakingVoice(true);
      utterance.onend = () => setIsSpeakingVoice(false);
      utterance.onerror = () => setIsSpeakingVoice(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < scenario.steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      const nextStep = scenario.steps[nextIndex];
      if (nextStep.speaker === 'sokra') {
        speakText(nextStep.audioSpeech);
      }
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingVoice(false);
  };

  return (
    <section id="demo" className="py-20 lg:py-28 bg-[#F8F9FA] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título de la Sección */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-full text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-4">
            <span>Simulador de Interacción en Vivo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            Experimenta cómo guía Sokra sin dar la respuesta
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B]">
            Elige un ejercicio de ejemplo y reproduce la interacción real por voz. Observa cómo las micro-preguntas activan el razonamiento deductivo del alumno.
          </p>
        </div>

        {/* Selector de Escenarios */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                setSelectedScenarioIndex(idx);
                setCurrentStepIndex(0);
              }}
              className={`px-5 py-2.5 rounded-2xl border-3 text-sm font-extrabold font-quicksand transition-all flex items-center gap-2 ${
                selectedScenarioIndex === idx
                  ? 'bg-[#2B5B84] text-white border-[#1E3A56] shadow-[0_4px_0_#14283C] translate-y-[-2px]'
                  : 'bg-white text-[#2B5B84] border-[#2B5B84] shadow-[0_3px_0_#1E3A56] hover:bg-[#F0F6FA]'
              }`}
            >
              <span>{sc.title}</span>
              <span className={`text-xs px-2 py-0.5 rounded-lg border flex items-center ${
                selectedScenarioIndex === idx
                  ? 'bg-[#1E3A56] border-[#3D74A3] text-white'
                  : 'bg-[#EAF0F6] border-[#2B5B84]/40 text-[#2B5B84]'
              }`}>
                <KatexFormula formula={sc.equationLatex} className={selectedScenarioIndex === idx ? 'text-white' : 'text-[#2B5B84]'} />
              </span>
            </button>
          ))}
        </div>

        {/* Contenedor Principal del Simulador */}
        <div className="crayon-card max-w-4xl mx-auto p-6 sm:p-10 relative bg-white">
          
          <div className="washi-tape flex items-center gap-2">
            <span>{scenario.category}</span>
            <span>·</span>
            <span className="text-white font-bold inline-flex items-center">
              <KatexFormula formula={scenario.equationLatex} className="text-white [&_.katex]:text-white" />
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
            
            {/* Columna Izquierda: Mascota y Estado de Voz */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-[#F8F9FA] border-2 border-[#D0DBE5] rounded-2xl">
              <Socrates 
                size={180} 
                state={
                  currentStepIndex === scenario.steps.length - 1
                    ? 'happy'
                    : isSpeakingVoice
                    ? 'talk'
                    : currentStep.speaker === 'sokra'
                    ? 'talk'
                    : 'think'
                }
                showBubble={false}
                showThought={currentStep.speaker === 'student'}
                slate={scenario.equationDisplay}
                onTap={() => speakText(currentStep.audioSpeech)}
              />
              
              <div className="mt-3 flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isSpeakingVoice ? 'bg-[#38B000] animate-ping' : 'bg-[#FF8C42]'}`} />
                <span className="text-xs font-bold text-[#1E3A56]">
                  {isSpeakingVoice ? 'Sócrates está hablando...' : currentStep.speaker === 'sokra' ? 'Sócrates explica' : 'Sócrates te escucha'}
                </span>
              </div>

              {/* Botón para escuchar la frase actual */}
              <button
                onClick={() => speakText(currentStep.audioSpeech)}
                className="mt-4 crayon-btn-3d px-4 py-2 text-xs w-full flex items-center justify-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 text-[#FF8C42]" />
                <span>Escuchar con Voz Real</span>
              </button>
            </div>

            {/* Columna Derecha: Diálogo Socrático Progresivo */}
            <div className="md:col-span-8 flex flex-col justify-between min-h-[300px]">
              
              {/* Lista de intervenciones hasta el paso actual */}
              <div className="space-y-4 mb-6">
                <AnimatePresence mode="popLayout">
                  {scenario.steps.slice(0, currentStepIndex + 1).map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className={`p-4 rounded-2xl border-2 flex flex-col gap-1.5 ${
                        step.speaker === 'sokra'
                          ? 'bg-[#EAF0F6] border-[#2B5B84] shadow-[0_3px_0_#1E3A56]'
                          : 'bg-[#FFF3EB] border-[#FF8C42] shadow-[0_3px_0_#E06F26] ml-6'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`text-xs font-black uppercase tracking-wider ${
                          step.speaker === 'sokra' ? 'text-[#2B5B84]' : 'text-[#E06F26]'
                        }`}>
                          {step.speaker === 'sokra' ? '🏛️ Sócrates (Tutor Socrático)' : '👦 Estudiante (Por Voz)'}
                        </span>

                        {step.mathFormula && (
                          <div className={`px-2.5 py-1 rounded-xl border-2 shadow-xs flex items-center gap-1.5 shrink-0 ${
                            step.speaker === 'sokra'
                              ? 'bg-white border-[#2B5B84]/40 text-[#2B5B84]'
                              : 'bg-white border-[#FF8C42]/50 text-[#E06F26]'
                          }`}>
                            <span className={`text-[10px] font-black uppercase tracking-wider border-r pr-1.5 hidden xs:inline-block ${
                              step.speaker === 'sokra' ? 'text-[#FF8C42] border-[#CBD5E1]' : 'text-[#2B5B84] border-[#CBD5E1]'
                            }`}>
                              Pizarra
                            </span>
                            <KatexFormula formula={step.mathFormula} />
                          </div>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-bold font-quicksand text-[#1E293B] leading-relaxed">
                        "{step.text}"
                      </p>

                      {step.hint && (
                        <div className="text-xs font-bold text-[#38B000] flex items-center gap-1 mt-1">
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{step.hint}</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Controles de avance del simulador */}
              <div className="pt-4 border-t-2 border-[#D0DBE5] flex items-center justify-between gap-4">
                <div className="text-xs font-bold text-[#64748B]">
                  Paso {currentStepIndex + 1} de {scenario.steps.length}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleReset}
                    className="p-2.5 rounded-xl border-2 border-[#D0DBE5] bg-white text-[#64748B] hover:text-[#2B5B84] shadow-[0_2px_0_#D0DBE5]"
                    title="Reiniciar diálogo"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>

                  {currentStepIndex < scenario.steps.length - 1 ? (
                    <button
                      onClick={handleNextStep}
                      className="crayon-btn-primary px-5 py-2.5 text-sm flex items-center gap-2"
                    >
                      <span>Siguiente Respuesta</span>
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 px-4 py-2 bg-[#EBF8E6] text-[#2D8C00] border-2 border-[#38B000] rounded-xl font-black text-xs">
                      <Check className="w-4 h-4" />
                      <span>¡Problema deducido con éxito!</span>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mic, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { Socrates } from './Socrates';

export const HeroSection: React.FC = () => {
  const [mascotMood, setMascotMood] = useState<'idle' | 'speaking' | 'celebrating'>('speaking');

  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Columna Izquierda: Copy de Valor y CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Badge de Confianza Pedagógica */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-full shadow-[0_2px_0_#E06F26] mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#FF8C42]" />
              <span className="text-xs sm:text-sm font-extrabold font-quicksand text-[#E06F26] tracking-wide uppercase">
                Andamiaje Cognitivo para Niños de 6 a 14 Años
              </span>
            </motion.div>

            {/* Titular Principal */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-quicksand text-[#1E293B] leading-[1.12] tracking-tight mb-6"
            >
              Aprender a <span className="text-[#2B5B84] underline decoration-[#FF8C42] decoration-wavy decoration-4">pensar</span>, no a <span className="text-[#64748B] line-through decoration-[#E06F26] decoration-4">copiar</span>.
            </motion.h1>

            {/* Subtítulo Descriptivo */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl font-medium text-[#475569] leading-relaxed mb-8 max-w-2xl"
            >
              El primer tutor socrático de matemáticas por voz impulsado por IA. Guía a los estudiantes descomponiendo los problemas en micro-preguntas orientadoras, <strong className="text-[#1E293B]">prohibiendo estrictamente dar la solución directa</strong> para que el alumno desarrolle autonomía lógica real ante los exámenes.
            </motion.p>

            {/* Botones de Acción Táctiles 3D */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <a 
                href="#demo"
                className="crayon-mic-btn px-8 py-4 text-base sm:text-lg flex items-center justify-center gap-3 text-center"
              >
                <Mic className="w-5 h-5 animate-pulse" />
                <span>Probar Tutor por Voz en Vivo</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a 
                href="#metodo"
                className="crayon-btn-3d px-6 py-4 text-base flex items-center justify-center gap-2"
              >
                <span>¿Cómo funciona el método?</span>
              </a>
            </motion.div>

            {/* Sellos de Confianza Rápidos */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 pt-2 border-t-2 border-[#D0DBE5]/60 text-xs sm:text-sm font-bold text-[#64748B]"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
                <span>Sin teclado: 100% natural por voz</span>
              </div>
              <Link
                to="/seguridad-coppa"
                className="flex items-center gap-2 hover:text-[#2B5B84] transition-colors cursor-pointer text-left group"
                title="Ver protocolos de seguridad y privacidad infantil COPPA"
              >
                <ShieldCheck className="w-4 h-4 text-[#2B5B84] group-hover:scale-110 transition-transform" />
                <span className="underline decoration-dotted decoration-[#2B5B84]/40 underline-offset-4">Privacidad infantil estricta (COPPA)</span>
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-[#FF8C42] font-black text-base">★ 4.9/5</span>
                <span>Avalado por docentes</span>
              </div>
            </motion.div>

          </div>

          {/* Columna Derecha: Pizarra Interactiva con Sócrates */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Cinta Washi-Tape decorativa sobre la pizarra */}
            <div className="washi-tape">
              Pizarra Socrática en Tiempo Real
            </div>

            {/* Tarjeta Pizarra Crayon */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="crayon-card w-full max-w-lg pt-9 sm:pt-11 px-6 sm:px-8 pb-6 sm:pb-8 relative bg-white"
            >
              {/* Header de la Pizarra con sesión activa */}
              <div className="flex items-center justify-between pb-3 mb-1 border-b-2 border-[#D0DBE5]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#38B000] animate-ping" />
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#2B5B84]">
                    Sesión Activa con Sócrates
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-extrabold text-[#FF8C42] bg-[#FFF3EB] px-3 py-1 rounded-xl border border-[#FF8C42]">
                  Nivel 2 · Álgebra
                </span>
              </div>

              {/* Mascota Sócrates con diálogo emergente */}
              <div className="flex flex-col items-center mb-5 -mt-3 sm:-mt-5">
                <Socrates 
                  size={240} 
                  state={mascotMood === 'celebrating' ? 'happy' : mascotMood === 'speaking' ? 'talk' : 'idle'}
                  showBubble={false}
                  showThought={false}
                  slate="2x+4"
                  onTap={() => setMascotMood(mascotMood === 'celebrating' ? 'speaking' : 'celebrating')}
                />
                
                {/* Bocadillo Socrático de Sócrates */}
                <div className="relative mt-3 p-4 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] text-center max-w-sm">
                  <p className="text-xs sm:text-sm font-extrabold font-quicksand text-[#1E3A56] leading-snug">
                    "¡Muy bien! Tenemos <span className="math-term-highlight">2x + 4 = 12</span>. ¿Qué término debemos quitar primero para dejar sola a la incógnita?"
                  </p>
                  {/* Flecha del bocadillo */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-[#2B5B84]" />
                </div>
              </div>

              {/* Pizarra de Ecuación con Resaltado Fluorescente */}
              <div className="p-4 bg-[#F8F9FA] border-2 border-dashed border-[#2B5B84] rounded-2xl mb-4 text-center">
                <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-1">
                  Ecuación a Resolver
                </div>
                <div className="text-3xl font-black font-quicksand text-[#2B5B84] tracking-wider">
                  2x <span className="bg-[#FFF3EB] text-[#E06F26] px-2 py-0.5 rounded-lg border-2 border-[#FF8C42] inline-block animate-pulse">+ 4</span> = 12
                </div>
                <div className="text-[11px] font-semibold text-[#38B000] mt-1.5 flex items-center justify-center gap-1">
                  <span>💡 Pista deductiva: mira el número que suma a 2x</span>
                </div>
              </div>

              {/* Respuesta del Estudiante por Voz simulada */}
              <div className="p-3 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#FF8C42] text-white flex items-center justify-center font-black text-xs">
                    Tú
                  </div>
                  <span className="text-xs font-bold text-[#E06F26]">
                    "Debemos restar 4 a ambos lados"
                  </span>
                </div>
                <span className="text-xs font-black text-[#38B000] bg-white px-2 py-0.5 rounded-md border border-[#38B000]">
                  ✓ Correcto
                </span>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

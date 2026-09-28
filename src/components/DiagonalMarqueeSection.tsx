import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, HelpCircle, Check, Lightbulb } from 'lucide-react';

interface MarqueeItem {
  text: string;
  badge?: string;
  icon?: React.ReactNode;
  variant?: 'blue' | 'orange' | 'green' | 'chalk';
}

const ROW_TOP: MarqueeItem[] = [
  { text: '¿Qué número debemos quitar primero?', badge: 'Álgebra', variant: 'blue', icon: <HelpCircle className="w-4 h-4 text-[#FF8C42]" /> },
  { text: '¡Recuerda que una ecuación es una balanza!', badge: 'Pista Sokra', variant: 'orange', icon: <Sparkles className="w-4 h-4 text-white" /> },
  { text: '1/2 es mayor porque son porciones más grandes', badge: 'Fracciones', variant: 'green', icon: <Check className="w-4 h-4 text-[#38B000]" /> },
  { text: 'El error no es un fallo, ¡es tu mejor pista!', badge: 'Mentalidad', variant: 'chalk', icon: <Lightbulb className="w-4 h-4 text-[#FF8C42]" /> },
  { text: '¿Qué operación deshace la multiplicación?', badge: 'Deducción', variant: 'blue', icon: <MessageCircle className="w-4 h-4 text-[#FF8C42]" /> },
  { text: 'Multiplicar por negativo invierte el sentido de la balanza', badge: 'Regla de Signos', variant: 'orange', icon: <Sparkles className="w-4 h-4 text-white" /> },
  { text: '¡Excelente razonamiento, lo descubriste tú solo!', badge: 'Victoria', variant: 'green', icon: <Check className="w-4 h-4 text-[#38B000]" /> },
];

const ROW_BOTTOM: MarqueeItem[] = [
  { text: '2x + 4 = 12  →  2x = 8  →  x = 4', badge: 'KaTeX Step', variant: 'chalk' },
  { text: 'Área = base × altura = 24 cm²', badge: 'Geometría', variant: 'blue' },
  { text: '3/4 + 1/4 = 4/4 = 1 entero', badge: 'Fracciones', variant: 'green' },
  { text: 'a² + b² = c² (Teorema de Pitágoras)', badge: 'ESO', variant: 'orange' },
  { text: '(-3) × (-4) = +12 (Doble negación)', badge: 'Signos', variant: 'chalk' },
  { text: 'Perímetro = 2(a + b) = 20 cm', badge: 'Medidas', variant: 'blue' },
  { text: '2³ = 2 × 2 × 2 = 8', badge: 'Potencias', variant: 'green' },
];

export const DiagonalMarqueeSection: React.FC = () => {
  // Duplicamos los elementos para conseguir un bucle infinito continuo
  const duplicatedTop = [...ROW_TOP, ...ROW_TOP, ...ROW_TOP];
  const duplicatedBottom = [...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM];

  return (
    <div className="relative py-16 overflow-hidden select-none my-8">
      
      {/* Fondo y contenedor inclinado diagonalmente (Inspiración Wispr Flow) */}
      <div className="relative -rotate-2 scale-105 sm:scale-100 py-6">
        
        {/* Fila 1: Se desplaza hacia la izquierda en diagonal */}
        <div className="flex overflow-hidden mb-4">
          <motion.div
            className="flex gap-4 shrink-0"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 32,
            }}
            whileHover={{ transition: { duration: 60 } }}
          >
            {duplicatedTop.map((item, idx) => (
              <div
                key={idx}
                className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl border-3 text-sm font-extrabold font-quicksand whitespace-nowrap shadow-[0_4px_0_#1E3A56] ${
                  item.variant === 'blue'
                    ? 'bg-[#2B5B84] text-white border-[#1E3A56]'
                    : item.variant === 'orange'
                    ? 'bg-[#FF8C42] text-white border-[#D96016] shadow-[0_4px_0_#D96016]'
                    : item.variant === 'green'
                    ? 'bg-[#EBF8E6] text-[#2D8C00] border-[#38B000] shadow-[0_4px_0_#2D8C00]'
                    : 'bg-white text-[#1E293B] border-[#2B5B84]'
                }`}
              >
                {item.icon}
                <span>{item.text}</span>
                {item.badge && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-black/15 text-inherit border border-white/20">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Fila 2: Se desplaza en sentido inverso (hacia la derecha) */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-4 shrink-0"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 36,
            }}
            whileHover={{ transition: { duration: 70 } }}
          >
            {duplicatedBottom.map((item, idx) => (
              <div
                key={idx}
                className={`inline-flex items-center gap-3 px-5 py-3 rounded-2xl border-3 text-sm font-extrabold font-quicksand whitespace-nowrap shadow-[0_4px_0_#1E3A56] ${
                  item.variant === 'blue'
                    ? 'bg-[#EAF0F6] text-[#2B5B84] border-[#2B5B84]'
                    : item.variant === 'orange'
                    ? 'bg-[#FFF3EB] text-[#E06F26] border-[#FF8C42] shadow-[0_4px_0_#E06F26]'
                    : item.variant === 'green'
                    ? 'bg-[#38B000] text-white border-[#2D8C00] shadow-[0_4px_0_#2D8C00]'
                    : 'bg-white text-[#1E293B] border-[#2B5B84]'
                }`}
              >
                <span className="font-mono text-xs sm:text-sm font-bold tracking-wide">
                  {item.text}
                </span>
                {item.badge && (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-black/10 text-inherit">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Degradados laterales para difuminado de entrada y salida */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F8F9FA] to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F8F9FA] to-transparent z-20" />
    </div>
  );
};

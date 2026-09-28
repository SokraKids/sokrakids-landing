import React from 'react';
import { motion } from 'framer-motion';

export type MascotMood = 'idle' | 'speaking' | 'listening' | 'celebrating';

interface SokraMascotProps {
  mood?: MascotMood;
  className?: string;
  size?: number;
  onTap?: () => void;
}

export const SokraMascot: React.FC<SokraMascotProps> = ({
  mood = 'idle',
  className = '',
  size = 180,
  onTap,
}) => {
  return (
    <div 
      className={`relative inline-flex items-center justify-center select-none cursor-pointer ${className}`}
      onClick={onTap}
      title="¡Hola! Soy Sokra el Búho, tu tutor socrático."
      style={{ width: size, height: size }}
    >
      {/* Sombra de suelo ilustrada */}
      <motion.div 
        className="absolute bottom-1 bg-[#2B5B84]/20 rounded-full blur-[2px]"
        style={{ width: size * 0.7, height: size * 0.1 }}
        animate={{
          scale: mood === 'celebrating' ? [1, 0.6, 1] : mood === 'speaking' ? [1, 1.08, 1] : [1, 0.95, 1],
          opacity: mood === 'celebrating' ? [0.3, 0.1, 0.3] : 0.25,
        }}
        transition={{ repeat: Infinity, duration: mood === 'celebrating' ? 0.45 : 2.5, ease: 'easeInOut' }}
      />

      {/* Cuerpo principal animado */}
      <motion.div
        className="relative z-10 w-full h-full"
        animate={{
          y: mood === 'celebrating' ? [0, -18, 0] : mood === 'speaking' ? [0, -6, 0] : [0, -4, 0],
          rotate: mood === 'listening' ? [0, 4, 0] : 0,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{
          repeat: Infinity,
          duration: mood === 'celebrating' ? 0.45 : mood === 'speaking' ? 0.7 : 3,
          ease: 'easeInOut',
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-sm overflow-visible">
          <defs>
            {/* Gradiente Azul Cerúleo del cuerpo */}
            <linearGradient id="owlBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3C73A3" />
              <stop offset="100%" stopColor="#2B5B84" />
            </linearGradient>
            
            {/* Gradiente Vientre suave crema */}
            <linearGradient id="owlBelly" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FFF3EB" />
            </linearGradient>

            {/* Gradiente Pico y Acentos Mandarina */}
            <linearGradient id="mandarina" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFA66B" />
              <stop offset="100%" stopColor="#FF8C42" />
            </linearGradient>
          </defs>

          {/* Patitas naranjas de juguete */}
          <rect x="76" y="172" width="16" height="14" rx="8" fill="#FF8C42" stroke="#1E3A56" strokeWidth="3" />
          <rect x="108" y="172" width="16" height="14" rx="8" fill="#FF8C42" stroke="#1E3A56" strokeWidth="3" />

          {/* Cuerpo redondeado de búho con contorno oscuro */}
          <ellipse cx="100" cy="115" rx="68" ry="62" fill="url(#owlBody)" stroke="#1E3A56" strokeWidth="4.5" />

          {/* Alas laterales estilo Crayon */}
          <motion.path 
            d="M 33 110 C 22 135, 38 160, 52 145 Z" 
            fill="#234B6E" 
            stroke="#1E3A56" 
            strokeWidth="3.5"
            animate={mood === 'celebrating' ? { rotate: [0, -25, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.4 }}
          />
          <motion.path 
            d="M 167 110 C 178 135, 162 160, 148 145 Z" 
            fill="#234B6E" 
            stroke="#1E3A56" 
            strokeWidth="3.5"
            animate={mood === 'celebrating' ? { rotate: [0, 25, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.4 }}
          />

          {/* Vientre suave con motas matemáticas */}
          <ellipse cx="100" cy="128" rx="46" ry="40" fill="url(#owlBelly)" stroke="#FF8C42" strokeWidth="2.5" />
          
          {/* Pequeñas plumas decorativas en el pecho */}
          <path d="M 88 122 Q 100 128 112 122" stroke="#FF8C42" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M 92 134 Q 100 139 108 134" stroke="#FF8C42" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Gafas redondas de búho sabio */}
          <circle cx="76" cy="92" r="28" fill="#FFFFFF" stroke="#1E3A56" strokeWidth="4" />
          <circle cx="124" cy="92" r="28" fill="#FFFFFF" stroke="#1E3A56" strokeWidth="4" />
          {/* Puente de las gafas */}
          <path d="M 96 90 Q 100 86 104 90" stroke="#1E3A56" strokeWidth="4" fill="none" strokeLinecap="round" />

          {/* Ojos expresivos con pupilas */}
          <motion.circle 
            cx="78" 
            cy="92" 
            r="11" 
            fill="#1E293B"
            animate={mood === 'speaking' ? { scaleY: [1, 0.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 3, times: [0, 0.05, 0.1] }}
          />
          <motion.circle 
            cx="122" 
            cy="92" 
            r="11" 
            fill="#1E293B"
            animate={mood === 'speaking' ? { scaleY: [1, 0.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 3, times: [0, 0.05, 0.1] }}
          />

          {/* Brillos en las pupilas (curiosidad infantil) */}
          <circle cx="82" cy="88" r="3.5" fill="#FFFFFF" />
          <circle cx="126" cy="88" r="3.5" fill="#FFFFFF" />

          {/* Pico Mandarina Triangular */}
          <polygon points="100,102 88,118 112,118" fill="url(#mandarina)" stroke="#D96016" strokeWidth="3" />

          {/* Pajarita naranja de profesor */}
          <polygon points="86,155 100,158 86,163" fill="#FF8C42" stroke="#1E3A56" strokeWidth="2.5" />
          <polygon points="114,155 100,158 114,163" fill="#FF8C42" stroke="#1E3A56" strokeWidth="2.5" />
          <circle cx="100" cy="158" r="4.5" fill="#FFA66B" stroke="#1E3A56" strokeWidth="2" />

          {/* Birrete socrático de graduado */}
          <polygon points="100,24 154,42 100,56 46,42" fill="#1E293B" stroke="#14283C" strokeWidth="3" />
          <rect x="85" y="48" width="30" height="9" rx="3" fill="#1E293B" stroke="#14283C" strokeWidth="2" />
          {/* Botón y borla del birrete */}
          <circle cx="100" cy="38" r="4.5" fill="#FF8C42" />
          <path d="M 100 38 Q 128 42 136 62" stroke="#FF8C42" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <rect x="133" y="60" width="7" height="9" rx="2" fill="#FF8C42" />
        </svg>
      </motion.div>
    </div>
  );
};

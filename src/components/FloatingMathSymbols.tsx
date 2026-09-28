import React, { memo } from 'react';

interface SymbolConfig {
  symbol: string;
  top: string;
  left: string;
  color: string;
  size: string;
  opacity: number;
  animation: string;
  duration: string;
  delay: string;
}

const SYMBOLS: SymbolConfig[] = [
  // Columna Izquierda
  { symbol: '+', top: '8%', left: '5%', color: '#FF8C42', size: '26px', opacity: 0.22, animation: 'floatSlow1', duration: '18s', delay: '0s' },
  { symbol: '÷', top: '24%', left: '8%', color: '#38B000', size: '28px', opacity: 0.18, animation: 'floatSlow3', duration: '20s', delay: '1s' },
  { symbol: '√', top: '40%', left: '4%', color: '#2B5B84', size: '26px', opacity: 0.20, animation: 'floatSlow2', duration: '24s', delay: '4s' },
  { symbol: 'x²', top: '56%', left: '7%', color: '#FF8C42', size: '22px', opacity: 0.22, animation: 'floatSlow1', duration: '25s', delay: '5s' },
  { symbol: '−', top: '74%', left: '5%', color: '#38B000', size: '30px', opacity: 0.18, animation: 'floatSlow3', duration: '20s', delay: '3.5s' },
  { symbol: '∑', top: '90%', left: '8%', color: '#2B5B84', size: '22px', opacity: 0.18, animation: 'floatSlow2', duration: '26s', delay: '4s' },

  // Columna Derecha
  { symbol: 'π', top: '10%', left: '92%', color: '#2B5B84', size: '24px', opacity: 0.20, animation: 'floatSlow2', duration: '22s', delay: '2s' },
  { symbol: '×', top: '26%', left: '95%', color: '#FF8C42', size: '26px', opacity: 0.22, animation: 'floatSlow1', duration: '19s', delay: '3s' },
  { symbol: '=', top: '44%', left: '93%', color: '#38B000', size: '28px', opacity: 0.20, animation: 'floatSlow3', duration: '21s', delay: '2s' },
  { symbol: '∞', top: '62%', left: '94%', color: '#2B5B84', size: '24px', opacity: 0.18, animation: 'floatSlow2', duration: '23s', delay: '1.5s' },
  { symbol: '%', top: '78%', left: '92%', color: '#FF8C42', size: '24px', opacity: 0.22, animation: 'floatSlow1', duration: '22s', delay: '0.5s' },
  { symbol: '≠', top: '92%', left: '95%', color: '#38B000', size: '24px', opacity: 0.20, animation: 'floatSlow3', duration: '24s', delay: '2.5s' },
];

export const FloatingMathSymbols: React.FC = memo(() => {
  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none"
      aria-hidden="true"
    >
      {SYMBOLS.map((item, idx) => (
        <span
          key={idx}
          className="math-symbol-floating -translate-x-1/2"
          style={{
            top: item.top,
            left: item.left,
            color: item.color,
            fontSize: item.size,
            opacity: item.opacity,
            animationName: item.animation,
            animationDuration: item.duration,
            animationDelay: item.delay,
            animationIterationCount: 'infinite',
            animationTimingFunction: 'ease-in-out',
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
});

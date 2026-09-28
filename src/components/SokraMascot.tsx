import React from 'react';
import { Socrates, SocratesProps } from './Socrates';

export type MascotMood = 'idle' | 'speaking' | 'listening' | 'celebrating' | 'thinking' | 'happy' | 'talk' | 'think';

export interface SokraMascotProps extends Omit<SocratesProps, 'mood'> {
  mood?: MascotMood;
  className?: string;
  size?: number | string;
  onTap?: () => void;
}

/**
 * SokraMascot ahora renderiza el avatar oficial de Sócrates (Filósofo)
 * manteniendo total compatibilidad con props anteriores (mood, size, onTap).
 */
export const SokraMascot: React.FC<SokraMascotProps> = ({
  mood = 'idle',
  className = '',
  size = 180,
  onTap,
  ...props
}) => {
  return (
    <Socrates
      mood={mood}
      size={size}
      className={className}
      onTap={onTap}
      showBubble={props.showBubble ?? false}
      showThought={props.showThought ?? (mood === 'listening' || mood === 'thinking')}
      {...props}
    />
  );
};

export default SokraMascot;

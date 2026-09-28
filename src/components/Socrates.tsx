import React, { useEffect, useRef } from 'react';
import { createSocrates, SocratesState, SocratesApi } from './socrates-core';

export type AvatarState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'celebrating';

export interface SocratesProps {
  state?: SocratesState | AvatarState;
  mood?: AvatarState | SocratesState;
  bubble?: [string, string] | null;
  showBubble?: boolean;
  showThought?: boolean;
  slate?: string;
  size?: number | string;
  paused?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onTap?: () => void;
  onClick?: () => void;
}

export const Socrates: React.FC<SocratesProps> = ({
  state,
  mood = 'idle',
  bubble,
  showBubble,
  showThought,
  slate,
  size,
  paused = false,
  className = '',
  style = {},
  onTap,
  onClick
}) => {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<SocratesApi | null>(null);

  // Mapeo amigable de AvatarState / mood a SocratesState
  const resolveState = (s?: SocratesState | AvatarState): SocratesState => {
    switch (s) {
      case 'listening':
      case 'thinking':
      case 'think':
        return 'think';
      case 'speaking':
      case 'talk':
        return 'talk';
      case 'celebrating':
      case 'happy':
        return 'happy';
      case 'idle':
      default:
        return 'idle';
    }
  };

  const resolvedState = resolveState(state || mood);

  useEffect(() => {
    if (box.current) {
      api.current = createSocrates(box.current, {
        state: resolvedState,
        bubble: bubble !== undefined ? bubble : ['¿Cuánto es', '3 + 4?'],
        showBubble: showBubble !== undefined ? showBubble : !!bubble,
        showThought,
        slate: slate || '1 2 3',
        paused
      });
    }
    return () => {
      api.current?.destroy();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    if (api.current) {
      api.current.update({
        state: resolvedState,
        bubble: bubble !== undefined ? bubble : undefined,
        showBubble: showBubble !== undefined ? showBubble : (bubble !== undefined ? !!bubble : undefined),
        showThought,
        slate,
        paused
      });
    }
  }, [resolvedState, bubble?.[0], bubble?.[1], showBubble, showThought, slate, paused]);

  const handleClick = () => {
    if (onTap) onTap();
    if (onClick) onClick();
  };

  return (
    <div
      ref={box}
      className={`select-none cursor-pointer transition-transform active:scale-95 flex items-center justify-center ${className}`}
      onClick={handleClick}
      style={{
        width: size || '100%',
        maxWidth: '100%',
        maxHeight: '100%',
        aspectRatio: '440 / 470',
        ...style
      }}
      title="¡Hola! Soy Sócrates, tu tutor socrático."
    />
  );
};

export default Socrates;

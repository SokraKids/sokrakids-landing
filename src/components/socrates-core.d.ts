export const STATES: readonly ['idle', 'think', 'talk', 'happy'];
export type SocratesState = 'idle' | 'think' | 'talk' | 'happy';

export interface SocratesApi {
  update(opts: {
    state?: SocratesState;
    bubble?: [string, string] | string[] | null;
    slate?: string;
    paused?: boolean;
    showBubble?: boolean;
    showThought?: boolean;
  }): void;
  destroy(): void;
}

export function createSocrates(
  container: HTMLElement,
  opts?: {
    state?: SocratesState;
    bubble?: [string, string] | string[] | null;
    slate?: string;
    paused?: boolean;
    showBubble?: boolean;
    showThought?: boolean;
  }
): SocratesApi;

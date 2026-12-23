import { create } from 'zustand';
import { useWindows } from './windows';
export const useOpening = create<{
  fade: boolean;
  busy: boolean;
  tunnel: boolean;
  system: string;
  name: string;
  named: boolean;
  target: '' | 'door' | 'monitor';
  setName: (v: string) => void;
}>((set) => ({
  target: '',
  fade: false,
  busy: false,
  tunnel: false,
  system: '',
  name: localStorage.getItem('netvrse-player-name') || '',
  named: !!localStorage.getItem('netvrse-player-name'),
  setName: (v) => {
    const name = v.trim().slice(0, 24);
    if (name) {
      localStorage.setItem('netvrse-player-name', name);
      set({ name, named: true });
    }
  },
}));
let transitionTimers: number[] = [];
let transitionGeneration = 0;
export function cancelTransition() {
  transitionGeneration += 1;
  transitionTimers.forEach((timer) => window.clearTimeout(timer));
  transitionTimers = [];
  useOpening.setState({ busy: false, fade: false, tunnel: false });
}
export function transition(run: () => void, sleep = false) {
  if (useOpening.getState().busy) return;
  const generation = ++transitionGeneration;
  transitionTimers.forEach((timer) => window.clearTimeout(timer));
  transitionTimers = [];
  useWindows.getState().closeForTravel();
  useOpening.setState({ busy: true, fade: true });
  const first = window.setTimeout(
    () => {
      if (generation !== transitionGeneration) return;
      if (sleep) {
        run();
        useOpening.setState({ fade: false, busy: false });
      } else {
        useOpening.setState({ tunnel: true, fade: false });
        const second = window.setTimeout(() => {
          if (generation !== transitionGeneration) return;
          useOpening.setState({ fade: true });
          const third = window.setTimeout(() => {
            if (generation !== transitionGeneration) return;
            run();
            useOpening.setState({ tunnel: false, fade: false, busy: false });
          }, 1400);
          transitionTimers.push(third);
        }, 3200);
        transitionTimers.push(second);
      }
    },
    sleep ? 6500 : 1400,
  );
  transitionTimers.push(first);
}
export function toolsAvailable(mode: string, scene: string, line: number) {
  return (
    mode !== 'student' ||
    !scene.startsWith('P2-') ||
    (scene === 'P2-S006' && line >= 1 && useOpening.getState().named)
  );
}

import { create } from 'zustand';
import { useGame } from '../store';
import { useDemo } from './demo';
import { cancelTransition } from '../opening';

export const COURSE_LEVELS = ['L00', 'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12'];
export type CoursePhase = 'levels' | 'freeplay' | 'complete';
export const freeplayShowcase = [
  { caption: 'FREEPLAY: explore the network map and inspect the topology.', objective: 'See every device and connection without a scored work order.', panel: 'map' },
  { caption: 'FREEPLAY: open Cable Inventory and choose the cable you want to place.', objective: 'Practice selecting cable types and connecting real sockets.', panel: 'inventory' },
  { caption: 'FREEPLAY: open Link Inspector and repair or inspect a live link.', objective: 'Verify both endpoints and LINK UP status.', panel: 'links' },
  { caption: 'FREEPLAY: open the Device Inspector, Terminal and Command Generator.', objective: 'Practice the same configuration tools used in the lessons.', panel: 'device' },
  { caption: 'FREEPLAY: open Send PDU / Simulation and watch the packet journey.', objective: 'Replay request/reply events and inspect the TCP/IP and OSI layer map.', panel: 'pdu' },
  { caption: 'FREEPLAY: use the server rack to place and reposition networking devices.', objective: 'Experiment without changing student campaign progress.', panel: 'tablet' },
] as const;
interface CourseDemoState {
  active: boolean;
  phase: CoursePhase;
  levelIndex: number;
  freeplayIndex: number;
  running: boolean;
  caption: string;
  objective: string;
  completedLevels: string[];
  start: () => void;
  nextStep: () => void;
  play: () => void;
  pause: () => void;
  restart: () => void;
  skipLevel: () => void;
  exit: () => void;
  advanceLevel: () => void;
  advanceFreeplay: () => void;
}
const levelCaption = (level: string) => `PROFESSOR DEMO ${level}: watch the real device actions, dialogue explanation, validation result and packet evidence before the student attempts a fresh work order.`;
export const useCourseDemo = create<CourseDemoState>((set, get) => ({
  active: false,
  phase: 'levels',
  levelIndex: 0,
  freeplayIndex: 0,
  running: false,
  caption: '',
  objective: '',
  completedLevels: [],
  start: () => {
    useDemo.getState().pause();
    useGame.getState().start('professor', COURSE_LEVELS[0]);
    set({ active: true, phase: 'levels', levelIndex: 0, freeplayIndex: 0, running: false, completedLevels: [], caption: levelCaption('L00'), objective: 'Orientation: learn movement, controller input, inspection, tools and physical evidence.' });
    setTimeout(() => useDemo.getState().start(), 250);
  },
  nextStep: () => {
    const c = get();
    if (!c.active) return;
    if (c.phase === 'levels') {
      const d = useDemo.getState();
      if (d.status === 'complete') c.advanceLevel();
      else d.next();
    } else if (c.phase === 'freeplay') c.advanceFreeplay();
  },
  play: () => {
    const c = get();
    if (!c.active) return;
    if (c.phase === 'levels') {
      set({ running: true });
      if (useDemo.getState().status === 'complete') c.advanceLevel();
      else useDemo.getState().play();
    } else if (c.phase === 'freeplay') set({ running: true });
  },
  pause: () => {
    cancelTransition();
    useDemo.getState().pause();
    set({ running: false });
  },
  restart: () => {
    get().start();
  },
  skipLevel: () => {
    if (get().phase !== 'levels') return;
    cancelTransition();
    useDemo.getState().skip();
    get().advanceLevel();
  },
  advanceLevel: () => {
    const next = get().levelIndex + 1;
    const wasRunning = get().running;
    const finished = COURSE_LEVELS[get().levelIndex];
    const completedLevels = get().completedLevels.includes(finished) ? get().completedLevels : [...get().completedLevels, finished];
    useDemo.getState().pause();
    if (next >= COURSE_LEVELS.length) {
      useGame.getState().start('freeplay', 'L00');
      set({ phase: 'freeplay', levelIndex: COURSE_LEVELS.length - 1, freeplayIndex: 0, running: wasRunning, completedLevels, caption: freeplayShowcase[0].caption, objective: freeplayShowcase[0].objective });
      useGame.getState().open(freeplayShowcase[0].panel);
      return;
    }
    const level = COURSE_LEVELS[next];
    useGame.getState().start('professor', level);
    set({ levelIndex: next, running: wasRunning, completedLevels, caption: levelCaption(level), objective: `Level ${level}: watch the new concept, guided device actions, packet journey and final validation.` });
    setTimeout(() => {
      useDemo.getState().start();
      if (get().running) useDemo.getState().play();
    }, 250);
  },
  advanceFreeplay: () => {
    const next = get().freeplayIndex + 1;
    if (next >= freeplayShowcase.length) {
      set({ phase: 'complete', running: false, caption: 'FULL COURSE DEMO COMPLETE: the professor has seen every level flow and the Freeplay toolkit.', objective: 'Use Restart to watch again or Exit Demo to return to the home menu.' });
      return;
    }
    const item = freeplayShowcase[next];
    set({ freeplayIndex: next, caption: item.caption, objective: item.objective });
    if (item.panel === 'device') {
      const first = useGame.getState().network.devices[0];
      if (first) useGame.setState({ selected: first.id });
    }
    useGame.getState().open(item.panel);
  },
  exit: () => {
    cancelTransition();
    useDemo.getState().pause();
    set({ active: false, running: false, phase: 'levels' });
    useGame.setState({ screen: 'menu', panel: null, dialogue: false });
  },
}));

import { create } from 'zustand';
import { useGame } from '../store';
import { plan, type Step } from './demo';
import { teachingActive, teachingCompletionFlag } from './teachingConversation';
import { useWindows, withDemoWindows } from '../windows';
import {
  captureCheckpoint,
  restoreCheckpoint,
  configurationFingerprint,
  checkpointResult,
  type Checkpoint,
} from './demoCheckpoint';
export const demonstrationEvent = (level: string) => `${level}:DEMONSTRATION_WATCHED`;
let timer: ReturnType<typeof setTimeout> | undefined;
interface TeachingDemoState {
  active: boolean;
  level: string;
  steps: Step[];
  index: number;
  playing: boolean;
  inspecting: boolean;
  needsRestore: boolean;
  result: string;
  checkpoints: Checkpoint[];
  start: () => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  stopInspect: () => void;
  restoreCurrent: () => void;
  finish: () => void;
  cancel: () => void;
}
export const useTeachingDemo = create<TeachingDemoState>((set, get) => {
  const halt = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const allowed = () =>
    get().active &&
    useGame.getState().screen === 'game' &&
    useGame.getState().level === get().level &&
    teachingActive(useGame.getState());
  const differs = () => {
    const saved = get().checkpoints[get().index];
    return !!saved && configurationFingerprint(captureCheckpoint()) !== configurationFingerprint(saved);
  };
  return {
    active: false,
    level: '',
    steps: [],
    index: 0,
    playing: false,
    inspecting: false,
    needsRestore: false,
    result: '',
    checkpoints: [],
    start: () => {
      const g = useGame.getState();
      if (!teachingActive(g) || get().active) return;
      halt();
      const steps = plan(g.level);
      steps[0] = { ...steps[0], run: () => withDemoWindows(() => useGame.getState().open('work')) };
      set({
        active: true,
        level: g.level,
        steps,
        index: 0,
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Watch the real devices and windows. Next demonstrates one action.',
        checkpoints: [captureCheckpoint()],
      });
    },
    next: () => {
      halt();
      if (!allowed()) {
        set({ playing: false });
        return;
      }
      const s = get();
      if (s.index >= s.steps.length) {
        set({ playing: false });
        return;
      }
      if (differs()) {
        set({
          playing: false,
          inspecting: true,
          needsRestore: true,
          result:
            'The configuration changed during inspection. Restore this demonstration checkpoint to continue.',
        });
        return;
      }
      const before = s.checkpoints[s.index];
      try {
        if (s.checkpoints[s.index + 1]) restoreCheckpoint(s.checkpoints[s.index + 1], true);
        else s.steps[s.index].run();
      } catch (error) {
        restoreCheckpoint(before, true);
        set({
          playing: false,
          result: `The action could not finish: ${String(error)}. The previous safe state was restored.`,
        });
        return;
      }
      const after = captureCheckpoint(),
        checkpoints = [...s.checkpoints];
      checkpoints[s.index + 1] = after;
      const index = s.index + 1;
      set({
        index,
        checkpoints,
        result: checkpointResult(before, after),
        inspecting: false,
        needsRestore: false,
        playing: s.playing && index < s.steps.length,
      });
      if (s.playing && index < s.steps.length) timer = setTimeout(() => get().next(), 1800);
    },
    previous: () => {
      halt();
      if (!allowed() || get().index <= 1) return;
      const index = get().index - 1;
      restoreCheckpoint(get().checkpoints[index], true);
      set({
        index,
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Previous demonstrated action restored. Inspect its actual settings and console.',
      });
    },
    play: () => {
      if (!allowed() || get().index >= get().steps.length) return;
      set({ playing: true });
      get().next();
    },
    pause: () => {
      halt();
      set({ playing: false });
    },
    stopInspect: () => {
      halt();
      set({ playing: false, inspecting: true });
    },
    restoreCurrent: () => {
      halt();
      if (!allowed()) return;
      restoreCheckpoint(get().checkpoints[get().index], true);
      set({
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Demonstration checkpoint restored. Continue when ready.',
      });
    },
    finish: () => {
      if (!allowed() || get().index !== get().steps.length) return;
      if (differs()) {
        set({
          playing: false,
          inspecting: true,
          needsRestore: true,
          result: 'Restore the completed demonstration checkpoint before returning to practice.',
        });
        return;
      }
      const snapshot = get().checkpoints[0],
        level = get().level;
      halt();
      set({ active: false, playing: false });
      restoreCheckpoint(snapshot, true);
      useWindows.getState().closeForTravel();
      useGame.getState().event(demonstrationEvent(level));
      useGame.getState().persist();
      useGame.getState().restore();
    },
    cancel: () => {
      halt();
      const s = get();
      set({ active: false, playing: false, inspecting: false, needsRestore: false });
      if (s.active && s.checkpoints[0]) restoreCheckpoint(s.checkpoints[0], true);
    },
  };
});
export function previewTeaching(level: string, practiceOnly = false) {
  if (!/^L(0[1-9]|1[0-2])$/.test(level)) return;
  useTeachingDemo.getState().cancel();
  useGame.setState({ screen: 'menu' });
  useGame.getState().start('professor', level);
  useGame.setState({
    teachingPreview: true,
    dialogue: true,
    flags: useGame.getState().flags.filter((f) => f !== teachingCompletionFlag(level)),
    events: practiceOnly ? [demonstrationEvent(level)] : [],
    attemptActive: false,
  });
  // Keep the Professor chapter/scene picker available while previewing the lesson.
}

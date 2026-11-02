import { beforeAll, beforeEach, afterEach, it, expect, vi } from 'vitest';
let game: typeof import('../../src/store').useGame,
  demo: typeof import('../../src/engine/demo').useDemo,
  windows: typeof import('../../src/windows').useWindows;
const memory = new Map<string, string>();
beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memory.get(k) || null,
    setItem: (k: string, v: string) => memory.set(k, v),
    removeItem: (k: string) => memory.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  demo = (await import('../../src/engine/demo')).useDemo;
  windows = (await import('../../src/windows')).useWindows;
});
beforeEach(() => {
  vi.useFakeTimers();
  memory.clear();
  memory.set('netvrse-new-safety', 'yes');
  memory.set('netvrse-new-save-student', 'student-checkpoint');
  windows.setState({ items: [], drafts: {}, generators: {} });
  game.setState({ screen: 'menu', completed: [], ratings: {}, attempts: {} });
});
afterEach(() => {
  demo.getState().pause();
  vi.useRealTimers();
});
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s reverses every step and replays exact results without duplicates or student awards',
  (level) => {
    game.getState().start('professor', level);
    demo.getState().start();
    expect(demo.getState().index).toBe(0);
    vi.advanceTimersByTime(60000);
    expect(demo.getState().index).toBe(0);
    const total = demo.getState().steps.length;
    for (let i = 0; i < total; i++) {
      demo.getState().next();
      expect(demo.getState().index).toBe(i + 1);
    }
    expect(game.getState().journey.phase).toBe('completion');
    const end = JSON.stringify({
      network: game.getState().network,
      console: game.getState().console,
      events: game.getState().events,
    });
    for (let i = total; i > 1; i--) {
      demo.getState().previous();
      expect(demo.getState().index).toBe(i - 1);
      expect(game.getState().network).toEqual(demo.getState().checkpoints[i - 1].game.network);
    }
    for (let i = 1; i < total; i++) demo.getState().next();
    expect(
      JSON.stringify({
        network: game.getState().network,
        console: game.getState().console,
        events: game.getState().events,
      }),
    ).toBe(end);
    expect(game.getState().completed).toEqual([]);
    expect(game.getState().ratings).toEqual({});
    expect(game.getState().attempts).toEqual({});
    expect(memory.get('netvrse-new-save-student')).toBe('student-checkpoint');
    demo.getState().restart();
    expect(demo.getState().index).toBe(0);
    expect(game.getState().journey.phase).toBe('training');
  },
  30000,
);
it('stops at a boundary, preserves inspection edits and requires explicit checkpoint restoration', () => {
  game.getState().start('professor', 'L01');
  demo.getState().start();
  demo.getState().play();
  vi.advanceTimersByTime(3200);
  demo.getState().stopInspect();
  const i = demo.getState().index,
    network = JSON.stringify(game.getState().network);
  vi.advanceTimersByTime(60000);
  expect(demo.getState().index).toBe(i);
  expect(JSON.stringify(game.getState().network)).toBe(network);
  game.getState().open('handbook');
  demo.getState().resume();
  expect(demo.getState().status).toBe('manual');
  expect(demo.getState().needsRestore).toBe(false);
  demo.getState().stopInspect();
  game.getState().mutate((n) => {
    n.devices[0].hostname = 'MANUAL-EDIT';
  });
  demo.getState().resume();
  expect(demo.getState().needsRestore).toBe(true);
  expect(game.getState().network.devices[0].hostname).toBe('MANUAL-EDIT');
  demo.getState().next();
  expect(demo.getState().index).toBe(i);
  demo.getState().restore();
  expect(JSON.stringify(game.getState().network)).toBe(network);
  expect(windows.getState().items.some((w) => w.kind === 'handbook')).toBe(false);
  demo.getState().next();
  expect(demo.getState().index).toBe(i + 1);
});
it('pause retains position, read-only console inspection can resume, and student mode cannot run checkpoints', () => {
  game.getState().start('professor', 'L01');
  demo.getState().start();
  demo.getState().play();
  demo.getState().pause();
  const i = demo.getState().index;
  vi.advanceTimersByTime(60000);
  expect(demo.getState().index).toBe(i);
  demo.getState().stopInspect();
  game.getState().select('PC-01');
  game.getState().command('hostname');
  demo.getState().resume();
  expect(demo.getState().needsRestore).toBe(false);
  game.getState().start('student', 'L00');
  const n = JSON.stringify(game.getState().network);
  demo.getState().next();
  demo.getState().restore();
  expect(JSON.stringify(game.getState().network)).toBe(n);
});

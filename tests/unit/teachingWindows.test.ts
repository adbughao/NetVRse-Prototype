import { beforeAll, beforeEach, afterEach, it, expect, vi } from 'vitest';
let game: typeof import('../../src/store').useGame;
let windows: typeof import('../../src/windows').useWindows;
let demo: typeof import('../../src/engine/demo').useDemo;
let lesson: typeof import('../../src/engine/teachingConversation');
const memory = new Map<string, string>();
beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memory.get(k) || null,
    setItem: (k: string, v: string) => memory.set(k, v),
    removeItem: (k: string) => memory.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  windows = (await import('../../src/windows')).useWindows;
  demo = (await import('../../src/engine/demo')).useDemo;
  lesson = await import('../../src/engine/teachingConversation');
});
beforeEach(() => {
  vi.useFakeTimers();
  memory.clear();
  memory.set('netvrse-new-safety', 'yes');
  game.setState({ screen: 'menu', mode: 'professor', flags: [], completed: [], ratings: {}, attempts: {} });
  windows.setState({ items: [], drafts: {}, generators: {} });
});
afterEach(() => {
  demo.getState().pause();
  vi.useRealTimers();
});
it.each(['L01', 'L02', 'L07', 'L12'])(
  '%s Professor chapter entry has the same required teaching as Student View',
  (level) => {
    game.getState().start('professor', level);
    expect(lesson.teachingActive(game.getState())).toBe(true);
    const professorLine = lesson.currentTeaching(game.getState())!;
    game.setState({ mode: 'student', teachingPreview: false });
    expect(lesson.currentTeaching(game.getState())).toBe(professorLine);
    expect(memory.get('netvrse-new-save-student')).toBeUndefined();
  },
);
it('travel closes tools and drafts immediately, preserves the Professor picker, then opens the next teaching lesson', () => {
  game.getState().start('professor', 'L01');
  windows.getState().open('professor');
  windows.getState().open('device', 'SW-01', 'terminal');
  windows.getState().open('inventory');
  windows.setState({ drafts: { 'SW-01': 'hostname OLD' } });
  game.getState().start('professor', 'L02');
  expect(windows.getState().items.map((w) => w.kind)).toEqual(['professor']);
  expect(windows.getState().drafts).toEqual({});
  vi.runAllTimers();
  expect(game.getState().level).toBe('L02');
  expect(lesson.teachingActive(game.getState())).toBe(true);
  windows.getState().open('handbook');
  game.getState().enterScene('L02-S01');
  // A same-scene selection still switches from teaching to its authored story preview.
  expect(game.getState().teachingPreview).toBe(false);
  game.getState().enterScene('L02-S02');
  expect(windows.getState().items.map((w) => w.kind)).toEqual(['professor']);
});
it('a Professor practice checkpoint reloads into teaching without opening a student save', () => {
  game.getState().start('professor', 'L01');
  game.getState().save();
  game.setState({ teachingPreview: false });
  game.getState().load('professor');
  expect(lesson.teachingActive(game.getState())).toBe(true);
  expect(memory.get('netvrse-new-save-student')).toBeUndefined();
});
it('Professor can jump directly into DIY, or enter the next training lesson with the shared guide', () => {
  game.getState().start('professor', 'L01');
  game.getState().enterScene('L01-S04');
  expect(game.getState().attemptActive).toBe(true);
  expect(game.getState().teachingPreview).toBe(false);
  game.setState({ journey: { ...game.getState().journey, phase: 'invitation', pending: 'L02' } });
  game.getState().enterTraining();
  vi.runAllTimers();
  expect(game.getState().level).toBe('L02');
  expect(lesson.teachingActive(game.getState())).toBe(true);
  expect(memory.get('netvrse-new-save-student')).toBeUndefined();
});
it('Professor playback replaces obsolete tool windows and backward replay does not resurrect inspection clutter', () => {
  game.getState().start('professor', 'L01');
  windows.getState().open('professor');
  demo.getState().start();
  while (demo.getState().index < demo.getState().steps.length) {
    demo.getState().next();
    expect(
      windows.getState().items.filter((w) => !['work', 'professor', 'signal'].includes(w.kind)).length,
    ).toBeLessThanOrEqual(1);
  }
  demo.getState().stopInspect();
  windows.getState().open('handbook');
  demo.getState().previous();
  expect(windows.getState().items.some((w) => w.kind === 'handbook')).toBe(false);
  expect(windows.getState().items.some((w) => w.kind === 'professor')).toBe(true);
  expect(memory.get('netvrse-new-save-student')).toBeUndefined();
});

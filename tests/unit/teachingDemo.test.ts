import { beforeAll, beforeEach, afterEach, it, expect, vi } from 'vitest';
import { checks } from '../../src/engine/gameplay';
import { teachingLines } from '../../src/engine/teachingConversation';
let game: typeof import('../../src/store').useGame,
  demo: typeof import('../../src/engine/teachingDemo').useTeachingDemo;
const data = new Map<string, string>();
beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k) || null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  demo = (await import('../../src/engine/teachingDemo')).useTeachingDemo;
});
beforeEach(() => {
  vi.useFakeTimers();
  demo.getState().cancel();
  data.clear();
  data.set('netvrse-new-safety', 'yes');
  game.setState({ screen: 'menu', flags: [], completed: [], ratings: {}, attempts: {} });
});
afterEach(() => {
  demo.getState().cancel();
  vi.useRealTimers();
});
it('a remembered completed lesson returns to DIY readiness rather than a blocked demonstration prompt', async () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student', flags: ['L01_LAB2_COMPLETE'], events: [] });
  const { currentTeaching } = await import('../../src/engine/teachingConversation');
  expect(currentTeaching(game.getState())).toBeUndefined();
  demo.getState().start();
  expect(demo.getState().active).toBe(false);
  game.getState().beginAttempt();
  expect(game.getState().attemptActive).toBe(true);
});
it.each(Array.from({ length: 12 }, (_, i) => `L${String(i + 1).padStart(2, '0')}`))(
  '%s uses actual Professor actions, then restores unsolved student practice without awards',
  (level) => {
    game.getState().start('professor', level);
    game.setState({ mode: 'student' });
    game.getState().persist();
    const saved = data.get('netvrse-new-save-student'),
      network = JSON.stringify(game.getState().network);
    game.getState().next();
    expect(game.getState().events.some((e) => e.includes(':TEACH:'))).toBe(false);
    demo.getState().start();
    demo.getState().finish();
    expect(demo.getState().active).toBe(true);
    while (demo.getState().index < demo.getState().steps.length) {
      const i = demo.getState().index;
      demo.getState().next();
      expect(demo.getState().index).toBe(i + 1);
    }
    expect(
      checks(level, game.getState().network, game.getState().events, game.getState().report).every(
        (c) => c.pass,
      ),
    ).toBe(true);
    expect(game.getState().attemptActive).toBe(false);
    expect(game.getState().resultShown).toBe(false);
    expect(game.getState().ratings).toEqual({});
    game.getState().persist();
    expect(data.get('netvrse-new-save-student')).toBe(saved);
    demo.getState().finish();
    expect(demo.getState().active).toBe(false);
    expect(JSON.stringify(game.getState().network)).toBe(network);
    expect(game.getState().console).toEqual({});
    expect(game.getState().events).toContain(`${level}:DEMONSTRATION_WATCHED`);
    expect(game.getState().events.some((e) => e.includes(':TEACH:'))).toBe(false);
    game.getState().beginAttempt();
    expect(game.getState().attemptActive).toBe(false);
    game.getState().next();
    expect(game.getState().events).toContain(teachingLines(level)[0].id);
  },
  30000,
);
it('pauses, reverses, detects inspection edits and cancels safely', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student' });
  const initial = JSON.stringify(game.getState().network);
  demo.getState().start();
  demo.getState().play();
  demo.getState().pause();
  const i = demo.getState().index;
  vi.advanceTimersByTime(10000);
  expect(demo.getState().index).toBe(i);
  demo.getState().next();
  demo.getState().previous();
  expect(demo.getState().index).toBe(i);
  demo.getState().stopInspect();
  game.getState().mutate((n) => (n.devices[0].hostname = 'INSPECT-EDIT'));
  demo.getState().next();
  expect(demo.getState().needsRestore).toBe(true);
  expect(game.getState().network.devices[0].hostname).toBe('INSPECT-EDIT');
  demo.getState().restoreCurrent();
  demo.getState().next();
  expect(demo.getState().index).toBe(i + 1);
  demo.getState().cancel();
  expect(JSON.stringify(game.getState().network)).toBe(initial);
  expect(game.getState().events).not.toContain('L01:DEMONSTRATION_WATCHED');
});

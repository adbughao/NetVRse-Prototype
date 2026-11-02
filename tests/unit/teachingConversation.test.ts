import { beforeAll, beforeEach, it, expect, vi } from 'vitest';
import { teachingLines, currentTeaching } from '../../src/engine/teachingConversation';
let game: typeof import('../../src/store').useGame, plan: typeof import('../../src/engine/demo').plan;
beforeAll(async () => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => data.get(k) || null,
    setItem: (k: string, v: string) => data.set(k, v),
    removeItem: (k: string) => data.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  plan = (await import('../../src/engine/demo')).plan;
});
beforeEach(() => {
  game.setState({ screen: 'menu', flags: [], completed: [], ratings: {}, attempts: {} });
});
it.each(Array.from({ length: 11 }, (_, i) => `L${String(i + 2).padStart(2, '0')}`))(
  '%s blocks DIY, gates teaching actions, and starts a fresh independent network only after the conversation',
  (level) => {
    game.getState().start('professor', level);
    game.setState({ mode: 'student' });
    game.getState().beginAttempt();
    expect(game.getState().attemptActive).toBe(false);
    game.getState().event(`${level}:DEMONSTRATION_WATCHED`);
    game.getState().next();
    expect(game.getState().events).toContain(teachingLines(level)[0].id);
    // Perform the existing simulator solver's real operations as a unit-level fixture, without awarding student completion.
    for (const step of plan(level)) step.run();
    expect(game.getState().resultShown).toBe(false);
    let guard = 0;
    while (currentTeaching(game.getState()) && guard++ < 1000) {
      const line = currentTeaching(game.getState())!;
      if (line.target && game.getState().network.devices.some((d) => d.id === line.target)) {
        game.getState().select(line.target);
        game.getState().event(`terminal-open:${line.target}`);
      }
      const command = line.action.match(/Execute (.+) as one command\./)?.[1];
      if (command) game.getState().command(command);
      if (line.action.includes('copy running-config startup-config') && !line.valid(game.getState())) {
        game.getState().command('end');
        game.getState().command('copy running-config startup-config');
      }
      expect(line.valid(game.getState()), `${level} ${line.id} ${line.action}`).toBe(true);
      game.getState().next();
    }
    expect(guard).toBeLessThan(1000);
    expect(game.getState().flags).toContain(`${level}_GUIDED_COMPLETE`);
    game.getState().beginAttempt();
    expect(game.getState().attemptActive).toBe(true);
    expect(game.getState().events).toEqual([]);
    expect(game.getState().console).toEqual({});
    expect(game.getState().resultShown).toBe(false);
    game.setState({ hints: [3], invalid: 2 });
    game.getState().retryAttempt();
    expect(game.getState().hints).toEqual([]);
    expect(game.getState().invalid).toBe(0);
    expect(game.getState().attemptActive).toBe(true);
    game.getState().repeatTeaching();
    expect(game.getState().attemptActive).toBe(false);
    expect(game.getState().flags).not.toContain(`${level}_GUIDED_COMPLETE`);
    expect(currentTeaching(game.getState())?.id).toBe(teachingLines(level)[0].id);
    game.getState().beginAttempt();
    expect(game.getState().attemptActive).toBe(false);
  },
);
it('Next cannot bypass a required physical configuration action', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student' });
  game.getState().event('L01:DEMONSTRATION_WATCHED');
  for (let i = 0; i < 20; i++) game.getState().next();
  const line = currentTeaching(game.getState())!;
  expect(line.valid(game.getState())).toBe(false);
  const id = line.id;
  game.getState().next();
  expect(currentTeaching(game.getState())!.id).toBe(id);
  game.getState().beginAttempt();
  expect(game.getState().attemptActive).toBe(false);
});

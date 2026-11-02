import { beforeAll, it, expect, vi } from 'vitest';
import { l01Dialogue } from '../../src/engine/l01Dialogue';
import { makeScenario } from '../../src/engine/scenarios';
let game: typeof import('../../src/store').useGame, windows: typeof import('../../src/windows').useWindows;
beforeAll(async () => {
  const memory = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memory.get(k) || null,
    setItem: (k: string, v: string) => memory.set(k, v),
    removeItem: (k: string) => memory.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  windows = (await import('../../src/windows')).useWindows;
});
it('has separate hands-on steps for inventory, pickup, port inspection, fault repair and generator copying', () => {
  const steps = l01Dialogue();
  expect(steps.length).toBeGreaterThan(45);
  for (const word of [
    'Click Cables',
    'Click Take selected cable',
    'Inspect socket beside ETH0',
    'Click Detach',
    'Copy to terminal',
    'Your parameter values',
  ])
    expect(
      steps.some((x) => x.action.includes(word)),
      word,
    ).toBe(true);
});
it('explains parameters, real IOS mode names, save source/destination and diagnostic limitations', () => {
  const text = l01Dialogue()
    .map((x) => x.text)
    .join('\n');
  for (const word of [
    'parameter',
    'user EXEC',
    'privileged EXEC',
    'global configuration',
    'startup-config',
    'ICMP',
    'TCP/UDP',
    'does not present a password-login prompt',
    'educational simulator also lists switching',
  ])
    expect(text).toContain(word);
});
it('pickup requires a real fresh held cable and endpoint inspection requires the actual socket interaction', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student' });
  const pickup = l01Dialogue().find((x) => x.action === 'Click Take selected cable.')!;
  expect(pickup.valid(game.getState())).toBe(false);
  game.getState().takeCable();
  expect(pickup.valid(game.getState())).toBe(true);
  game.setState({ held: null });
  const inspect = l01Dialogue().find((x) => x.action.includes('PC-01 → info → Inspect socket'))!;
  expect(inspect.valid(game.getState())).toBe(false);
  game.getState().snap({ device: 'PC-01', port: 'ETH0' });
  expect(inspect.valid(game.getState())).toBe(true);
});
it('opening an old demo window does not count as personally opening the cable inventory', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student' });
  windows.getState().open('inventory');
  const step = l01Dialogue().find((x) => x.action.startsWith('Click Cables'))!;
  expect(step.valid(game.getState())).toBe(false);
  game.getState().open('inventory');
  expect(step.valid(game.getState())).toBe(true);
});
it('old L01 DIY checkpoints are backed up and enter the new lab without losing best scores', () => {
  localStorage.setItem('netvrse-new-safety', 'yes');
  game.getState().start('professor', 'L01');
  game.setState({
    mode: 'student',
    network: makeScenario('L01', true),
    flags: ['L01_GUIDED_COMPLETE'],
    attemptActive: true,
    ratings: { L01: 2 },
  });
  game.getState().persist();
  const previous = localStorage.getItem('netvrse-new-save-student');
  game.getState().load('student');
  expect(localStorage.getItem('netvrse-before-l01-lab2')).toBe(previous);
  expect(game.getState().attemptActive).toBe(false);
  expect(game.getState().network.cables).toEqual([]);
  expect(game.getState().ratings.L01).toBe(2);
  expect(game.getState().dialogue).toBe(true);
});

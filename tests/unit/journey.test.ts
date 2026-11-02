import { beforeAll, beforeEach, it, expect, vi } from 'vitest';
import { makeScenario } from '../../src/engine/scenarios';
import { score } from '../../src/engine/network';
import { destination, revelation, sceneRows, activeNPCs } from '../../src/engine/storyFlow';
let game: typeof import('../../src/store').useGame, demo: typeof import('../../src/engine/demo');
const memory = new Map<string, string>();
beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memory.get(k) || null,
    setItem: (k: string, v: string) => memory.set(k, v),
    removeItem: (k: string) => memory.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  demo = await import('../../src/engine/demo');
});
beforeEach(() => {
  vi.useFakeTimers();
  memory.clear();
  memory.set('netvrse-new-safety', 'yes');
  game.setState({
    screen: 'menu',
    completed: [],
    ratings: {},
    attempts: {},
    journey: { phase: 'training', location: 'training', pending: null, storyDone: [] },
  });
});
it('a paused-over Professor autoplay cannot mutate the same-level guided teaching preview', () => {
  game.getState().start('professor', 'L01');
  demo.useDemo.getState().start();
  demo.useDemo.getState().play();
  const index = demo.useDemo.getState().index,
    network = JSON.stringify(game.getState().network);
  game.setState({ teachingPreview: true, attemptActive: false });
  vi.advanceTimersByTime(10000);
  expect(demo.useDemo.getState().index).toBe(index);
  expect(JSON.stringify(game.getState().network)).toBe(network);
  demo.useDemo.getState().pause();
});
it('repeated explicit direct hints charge repeatedly, stay above zero and never solve the network', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student', attemptActive: true });
  const before = JSON.stringify(game.getState().network);
  for (let i = 0; i < 10; i++) game.getState().hint(3, 'config');
  expect(game.getState().hints).toEqual(Array(10).fill(3));
  expect(score(false, game.getState().hints, 0).points).toBe(0);
  expect(JSON.stringify(game.getState().network)).toBe(before);
  expect(game.getState().resultShown).toBe(false);
  const count = game.getState().hints.length;
  game.getState().open('history');
  expect(game.getState().hints.length).toBe(count);
});
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s professor solver uses real actions and reaches mandatory completion without student awards',
  (level) => {
    memory.set('netvrse-new-save-student', 'untouched');
    game.getState().start('professor', level);
    demo.useDemo.getState().start();
    while (demo.useDemo.getState().index < demo.useDemo.getState().steps.length)
      demo.useDemo.getState().next();
    const s = game.getState();
    expect(s.journey.phase).toBe('completion');
    expect(s.completed).toEqual([]);
    expect(s.ratings).toEqual({});
    expect(s.attempts).toEqual({});
    expect(memory.get('netvrse-new-save-student')).toBe('untouched');
  },
);
it('returns L00 to Pip, waits for his conversation and preserves a declined invitation on reload', () => {
  game.getState().start('professor', 'L00');
  demo.useDemo.getState().start();
  while (demo.useDemo.getState().index < demo.useDemo.getState().steps.length) demo.useDemo.getState().next();
  game.getState().returnToStory();
  vi.runAllTimers();
  expect(game.getState().scene).toBe('L00-RETURN');
  expect(game.getState().journey.location).toBe('concourse');
  for (let i = 0; i < sceneRows('L00-RETURN').length; i++) game.getState().next();
  expect(game.getState().scene).toBe('L01-S01');
  for (let i = 0; i < sceneRows('L01-S01').length; i++) game.getState().next();
  expect(game.getState().journey).toMatchObject({ phase: 'invitation', pending: 'L01' });
  game.getState().open(null);
  game.getState().save();
  game.getState().load('professor');
  expect(game.getState().journey.pending).toBe('L01');
  expect(game.getState().journey.location).toBe('concourse');
  game.getState().enterTraining();
  game.getState().enterTraining();
  vi.runAllTimers();
  expect(game.getState().journey.phase).toBe('training');
  expect(game.getState().level).toBe('L01');
  expect(activeNPCs('L00-S01', 'training')).toEqual([]);
  expect(activeNPCs(game.getState().scene, 'training')).toContain('PIP');
});
it.each(['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12'])(
  '%s reveals only after explicit return and unlocks its next story after dialogue',
  (level) => {
    game.getState().start('professor', level);
    demo.useDemo.getState().start();
    while (demo.useDemo.getState().index < demo.useDemo.getState().steps.length)
      demo.useDemo.getState().next();
    expect(game.getState().scene).not.toBe(revelation(level));
    game.getState().returnToStory();
    vi.runAllTimers();
    expect(game.getState().scene).toBe(revelation(level));
    expect(game.getState().journey.location).toBe(destination(level));
    for (let i = 0; i < sceneRows(revelation(level)).length; i++) game.getState().next();
    vi.runAllTimers();
    expect(game.getState().journey.storyDone).toContain(level);
    expect(game.getState().journey.phase).toBe(level === 'L12' ? 'ending' : 'briefing');
    if (level !== 'L12') {
      const next = game.getState().level;
      const scene = game.getState().scene;
      for (let i = 0; i < sceneRows(scene).length; i++) game.getState().next();
      expect(game.getState().journey).toMatchObject({ phase: 'invitation', pending: next });
      game.getState().enterTraining();
      vi.runAllTimers();
      expect(game.getState().journey.phase).toBe('training');
      expect(game.getState().level).toBe(next);
    }
  },
);
it('deducts meaningful cable/configuration mistakes and hints but not inspection', () => {
  game.getState().start('professor', 'L01');
  game.setState({ mode: 'student', attemptActive: true });
  const g = () => game.getState();
  g().takeCable();
  g().snap({ device: 'PC-01', port: 'ETH0' });
  g().snap({ device: 'SW-01', port: 'ETH2' });
  expect(g().invalid).toBe(1);
  g().select('PC-01');
  g().open('handbook');
  expect(g().invalid).toBe(1);
  g().hint();
  expect(score(false, g().hints, g().invalid).stars).toBe(0);
  const c = g().network.cables[0];
  g().detach(c.id, 'b');
  g().snap({ device: 'SW-01', port: 'ETH1' });
  g().takeCable();
  g().snap({ device: 'PC-02', port: 'ETH0' });
  g().snap({ device: 'SW-01', port: 'ETH2' });
  g().select('SW-01');
  g().command('hostname wrong-mode');
  expect(g().invalid).toBe(2);
  for (const cmd of [
    'enable',
    'configure terminal',
    'hostname SW-LAB',
    'enable secret chosen-secret',
    'end',
    'copy running-config startup-config',
  ])
    g().command(cmd);
  g().select('PC-01');
  g().command('ping 192.168.1.20');
  expect(g().journey.phase).toBe('completion');
  expect(g().attempts.L01).toEqual({ points: 85, stars: 1, mistakes: 2, hints: 1 });
  expect(g().ratings.L01).toBe(1);
  g().hint();
  expect(g().hints).toHaveLength(1);
  g().load('student');
  expect(g().journey.phase).toBe('completion');
  expect(g().panel).toBe('signal');
  game.setState({ journey: { ...g().journey, storyDone: ['L00'] } });
  g().start('student', 'L01');
  game.setState({ flags: [...g().flags, 'L01_LAB2_COMPLETE'] });
  for (const step of demo.plan('L01')) step.run();
  expect(g().attempts.L01.points).toBe(100);
  expect(g().ratings.L01).toBe(3);
});
it('playback can pause, step, replay and reset without bypassing validation', () => {
  game.getState().start('professor', 'L03');
  demo.useDemo.getState().start();
  demo.useDemo.getState().pause();
  const i = demo.useDemo.getState().index;
  vi.advanceTimersByTime(5000);
  expect(demo.useDemo.getState().index).toBe(i);
  demo.useDemo.getState().next();
  expect(demo.useDemo.getState().index).toBe(i + 1);
  demo.useDemo.getState().replay();
  expect(demo.useDemo.getState().index).toBe(i + 1);
  demo.useDemo.getState().reset();
  expect(game.getState().journey.phase).toBe('training');
  expect(game.getState().resultShown).toBe(false);
});
it('reload restores the current dialogue line without awarding the manual save objective', () => {
  game.getState().start('professor', 'L03');
  game.getState().next();
  const line = game.getState().line;
  game.getState().load('professor');
  expect(game.getState().line).toBe(line);
  expect(game.getState().events).not.toContain('save');
});
it('a repeated wrong Execute is a new committed attempt, while show commands are free', () => {
  game.getState().start('professor', 'L03');
  game.setState({ mode: 'student', attemptActive: true });
  game.getState().select('R1');
  for (const cmd of [
    'enable',
    'configure terminal',
    'interface G0/1',
    'ip address 172.16.99.1 255.255.255.0',
  ])
    game.getState().command(cmd);
  expect(game.getState().invalid).toBe(1);
  game.getState().command('ip address 172.16.99.1 255.255.255.0');
  expect(game.getState().invalid).toBe(2);
  game.getState().command('end');
  game.getState().command('show ip interface brief');
  expect(game.getState().invalid).toBe(2);
});
it.each(['END-S02', 'END-S03'])(
  'earned final restoration reaches %s and the common sequel scene',
  (ending) => {
    game.getState().start('professor', 'L12');
    demo.useDemo.getState().start();
    while (demo.useDemo.getState().index < demo.useDemo.getState().steps.length)
      demo.useDemo.getState().next();
    game.getState().returnToStory();
    vi.runAllTimers();
    for (let i = 0; i < sceneRows(revelation('L12')).length; i++) game.getState().next();
    vi.runAllTimers();
    expect(game.getState().scene).toBe('END-S01');
    game.getState().enterScene(ending);
    for (let i = 0; i < sceneRows(ending).length; i++) game.getState().next();
    expect(game.getState().scene).toBe('END-S04');
    expect(game.getState().flags).toContain(ending === 'END-S02' ? 'ENDING_STAY' : 'ENDING_HOME');
  },
);
it('stale Professor playback cannot change a different level', () => {
  game.getState().start('professor', 'L01');
  demo.useDemo.getState().start();
  demo.useDemo.getState().pause();
  game.setState({ level: 'L03', network: makeScenario('L03') });
  const before = JSON.stringify(game.getState().network);
  demo.useDemo.getState().skip();
  demo.useDemo.getState().replay();
  demo.useDemo.getState().next();
  expect(JSON.stringify(game.getState().network)).toBe(before);
});
it('migrates an older completed save without losing its pending mystery or best stars', () => {
  game.getState().start('professor', 'L01');
  demo.useDemo.getState().start();
  while (demo.useDemo.getState().index < demo.useDemo.getState().steps.length) demo.useDemo.getState().next();
  game.setState({ mode: 'student', scene: 'L01-S05', line: 2, completed: ['L01'], ratings: { L01: 3 } });
  game.getState().persist();
  const data = JSON.parse(memory.get('netvrse-new-save-student')!);
  delete data.journey;
  delete data.attemptActive;
  delete data.attempts;
  memory.set('netvrse-new-save-student', JSON.stringify(data));
  game.getState().load('student');
  expect(game.getState().journey).toMatchObject({ phase: 'reveal', location: 'concourse' });
  expect(game.getState().line).toBe(2);
  expect(game.getState().ratings.L01).toBe(3);
});

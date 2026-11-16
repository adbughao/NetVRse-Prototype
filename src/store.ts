import { useWindows } from './windows';
import { taskHint, teachingHint } from './engine/taskHints';
import {
  teachingActive,
  advanceTeaching,
  currentTeaching,
  teachingCompletionFlag,
} from './engine/teachingConversation';
import { useTeachingDemo, demonstrationEvent } from './engine/teachingDemo';
import {
  destination,
  revelation,
  nextLevel,
  sceneRows,
  legacyJourney,
  type Phase,
  type Location,
} from './engine/storyFlow';
import {
  configurationMistake,
  isConfigurationCommand,
  wrongCable,
  repeatedCommandMistake,
} from './engine/assessment';
import { useOpening, transition, toolsAvailable } from './opening';
import { create } from 'zustand';
import { z } from 'zod';
import story from './content/story.json';
import { clone, device, attach, linkUp, type Network, type End, type Device } from './engine/network';
import { makeScenario } from './engine/scenarios';
import { checks, score } from './engine/gameplay';
import { execute, freshConsole, type ConsoleState } from './engine/cli';
import { parseSave } from './engine/save';
import { dialogueGate } from './engine/storyGates';
export type Panel =
  | 'pdu'
  | 'journey'
  | 'tablet'
  | 'signal'
  | 'device'
  | 'links'
  | 'inventory'
  | 'map'
  | 'handbook'
  | 'history'
  | 'archive'
  | 'chapters'
  | 'settings'
  | 'pause'
  | 'results'
  | 'professor'
  | 'work'
  | 'cast'
  | 'guide'
  | null;
export type Mode = 'student' | 'professor' | 'freeplay';
const settingsSchema = z.object({
  motion: z.boolean(),
  contrast: z.boolean(),
  controllers: z.boolean(),
  text: z.number().min(14).max(24),
  sensitivity: z.number().min(0.2).max(2),
  speed: z.number().min(1).max(8),
  volume: z.number().min(0).max(1),
  seated: z.boolean(),
});
export type Settings = z.infer<typeof settingsSchema>;
const defaults: Settings = {
  motion: true,
  contrast: false,
  controllers: false,
  text: 16,
  sensitivity: 1,
  speed: 3,
  volume: 0.3,
  seated: true,
};
const settings = (() => {
  try {
    return settingsSchema.parse(JSON.parse(localStorage.getItem('netvrse-new-settings') || 'null'));
  } catch {
    return defaults;
  }
})();
export interface Game {
  teachingPreview?: boolean;
  journey: { phase: Phase; location: Location; pending: string | null; storyDone: string[] };
  attemptActive: boolean;
  attempts: Record<string, { points: number; stars: number; mistakes: number; hints: number }>;
  offer: (level: string) => void;
  enterTraining: () => void;
  returnToStory: () => void;
  beginAttempt: () => void;
  retryAttempt: () => void;
  repeatTeaching: () => void;
  mistake: () => void;

  screen: 'menu' | 'game' | 'safety';
  mode: Mode;
  level: string;
  scene: string;
  line: number;
  dialogue: boolean;
  history: string[];
  seenScenes: string[];
  flags: string[];
  network: Network;
  selected: string;
  panel: Panel;
  events: string[];
  hints: number[];
  invalid: number;
  report: string;
  completed: string[];
  ratings: Record<string, number>;
  notice: string;
  console: Record<string, ConsoleState>;
  held: { cable: string; side: 'a' | 'b' } | null;
  cube: boolean;
  settings: Settings;
  clock: number;
  timer: boolean;
  resultShown: boolean;
  cameraAction: { id: number; kind: string };
  start: (mode: Mode, level?: string, empty?: boolean) => void;
  open: (panel: Panel) => void;
  event: (name: string) => void;
  mutate: (fn: (n: Network) => void, message?: string) => void;
  select: (id: string) => void;
  talk: (scene?: string) => void;
  next: () => void;
  previous: () => void;
  minimize: () => void;
  restore: () => void;
  enterScene: (id: string) => void;
  takeCable: (type?: 'straight' | 'cross') => void;
  snap: (end: End) => void;
  detach: (id: string, side: 'a' | 'b') => void;
  command: (input: string) => void;
  hint: (rung?: number, task?: string) => void;
  save: () => void;
  persist: () => void;
  load: (mode?: Mode) => void;
  setSettings: (p: Partial<Settings>) => void;
  action: (name: string) => void;
  spawn: (kind: Device['kind']) => void;
  evaluate: () => void;
}
const firstScene = (level: string) => story.scenes.find((s) => s.chapter === level)?.id || 'L00-S01';
export const useGame = create<Game>((set, get) => ({
  journey: { phase: 'prologue', location: 'laboratory', pending: null, storyDone: [] },
  attemptActive: false,
  attempts: {},
  screen: 'menu',
  mode: 'student',
  level: 'L00',
  scene: 'P2-S001',
  line: 0,
  dialogue: false,
  history: [],
  seenScenes: [],
  flags: [],
  network: makeScenario('L00'),
  selected: '',
  panel: null,
  events: [],
  hints: [],
  invalid: 0,
  report: '',
  completed: [],
  ratings: {},
  notice: '',
  console: {},
  held: null,
  cube: false,
  settings,
  clock: 0,
  timer: false,
  resultShown: false,
  cameraAction: { id: 0, kind: '' },
  start: (mode, level = 'L00', empty = false) => {
    useTeachingDemo.getState().cancel();
    if (
      mode === 'student' &&
      level !== 'L00' &&
      !get().journey.storyDone.includes(story.levels[story.levels.findIndex((l) => l.id === level) - 1]?.id)
    ) {
      set({ notice: 'Finish the previous chapter’s story conversation first.' });
      return;
    }
    if (
      get().screen === 'game' &&
      get().mode === mode &&
      get().level !== level &&
      !useOpening.getState().busy
    ) {
      transition(() => get().start(mode, level, empty));
      return;
    }
    if (get().mode !== mode) {
      if (get().screen === 'game') get().persist();
      let profile = {
        completed: [] as string[],
        ratings: {} as Record<string, number>,
        history: [] as string[],
        seenScenes: [] as string[],
        flags: [] as string[],
      };
      try {
        const saved = parseSave(JSON.parse(localStorage.getItem(`netvrse-new-save-${mode}`) || 'null'));
        profile = {
          completed: saved.completed,
          ratings: saved.ratings,
          history: saved.history,
          seenScenes: saved.seenScenes,
          flags: saved.flags,
        };
      } catch {
        /* A new mode starts with its own fresh profile. */
      }
      set(profile);
      try {
        const saved = parseSave(JSON.parse(localStorage.getItem(`netvrse-new-save-${mode}`) || 'null'));
        set({
          journey: saved.journey || { phase: 'training', location: 'training', pending: null, storyDone: [] },
          attempts: saved.attempts || {},
        });
      } catch {
        set({
          journey: { phase: 'training', location: 'training', pending: null, storyDone: [] },
          attempts: {},
        });
      }
    }
    useOpening.setState({ fade: false, busy: false, tunnel: false, system: '', named: mode !== 'student' });
    useWindows.getState().closeForTravel();
    set({
      screen: localStorage.getItem('netvrse-new-safety') ? 'game' : 'safety',
      journey: {
        phase: mode === 'student' && level === 'L00' ? 'prologue' : 'training',
        location: mode === 'student' && level === 'L00' ? 'laboratory' : 'training',
        pending: null,
        storyDone: get().journey.storyDone,
      },
      attemptActive: false,
      teachingPreview: mode === 'professor',
      flags: get().flags.filter(
        (f) =>
          (mode !== 'professor' || f !== teachingCompletionFlag(level)) &&
          (level !== 'L01' || f !== 'L01_GUIDED_COMPLETE'),
      ),
      mode,
      level,
      scene: mode === 'student' && level === 'L00' ? 'P2-S001' : firstScene(level),
      line: 0,
      dialogue: mode !== 'freeplay',
      network: empty
        ? { devices: [], cables: [], revision: 0 }
        : makeScenario(mode === 'freeplay' ? 'FREE' : level),
      events: [],
      hints: [],
      invalid: 0,
      report: '',
      selected: '',
      console: {},
      panel: null,
      held: null,
      resultShown: false,
      clock: 0,
      timer: false,
      notice: mode === 'professor' ? 'Guided demonstration • student progress is separate.' : '',
    });
    if (mode === 'freeplay')
      set({ network: { ...get().network, racks: [{ id: 'RACK-01', position: [6, 0, -1] }] } });
    if (mode !== 'freeplay') get().talk(get().scene);
  },
  open: (panel) => {
    if (
      panel &&
      !['pause', 'settings', 'professor'].includes(panel) &&
      get().screen === 'game' &&
      !toolsAvailable(get().mode, get().scene, get().line)
    )
      return;
    if (panel) useWindows.getState().open(panel, panel === 'device' ? get().selected : undefined);
    else {
      const active = [...useWindows.getState().items].sort((a, b) => b.z - a.z)[0];
      if (active) useWindows.getState().close(active.id);
    }
    set({ panel });
    if (panel) get().event(panel);
  },
  event: (name) => {
    if (get().events.includes(name)) return;
    set({ events: [...get().events, name] });
    get().evaluate();
  },
  mutate: (fn, message) => {
    const before = get().network;
    const network = clone(before);
    fn(network);
    network.revision++;
    if (configurationMistake(get().level, before, network)) get().mistake();
    set({ network, notice: message || 'Network state updated.' });
    get().evaluate();
  },
  select: (id) => {
    set({ selected: id, panel: 'device' });
    useWindows.getState().open('device', id);
    get().event('inspect');
  },
  talk: (scene) => {
    if (get().journey.phase === 'completion' || get().journey.phase === 'invitation') {
      get().open('signal');
      return;
    }
    const id = scene || get().scene;
    const rows = sceneRows(id, get().journey.phase);
    if (!rows.length) {
      set({ notice: 'This scene has stage directions in the Story Archive.', panel: 'archive' });
      return;
    }
    const current = id === get().scene ? get().line : 0;
    set({
      scene: id,
      line: current,
      dialogue: true,
      history: [...new Set([...get().history, rows[current]?.id || rows[0].id])],
    });
  },
  next: () => {
    if (useTeachingDemo.getState().active) {
      useTeachingDemo.getState().next();
      return;
    }
    if (teachingActive(get()) && !get().events.includes(demonstrationEvent(get().level))) {
      set({
        dialogue: true,
        notice:
          'First watch SIGNAL demonstrate the real solution. Then restore the practice network and repeat the actions yourself.',
      });
      return;
    }
    if (teachingActive(get())) {
      if (advanceTeaching(get())) {
        set({ flags: [...new Set([...get().flags, teachingCompletionFlag(get().level)])] });
        get().persist();
      } else if (currentTeaching(get())) set({ notice: currentTeaching(get())!.action });
      return;
    }
    const s = get(),
      rows = sceneRows(s.scene, s.journey.phase);
    if (useOpening.getState().busy) return;
    if (s.scene === 'P2-S004' && s.line === rows.length - 1 && !s.events.includes('follow-pip')) {
      set({ dialogue: false, notice: 'Follow Pip to the glowing platform, then restore the conversation.' });
      return;
    }
    if (rows[s.line]?.id === 'DL-0007') {
      transition(() => s.enterScene('P2-S002'), true);
      return;
    }
    if (s.scene === 'P2-S002' && s.line === 1 && !s.events.includes('door-tried')) {
      set({ dialogue: false, notice: 'Stand up, walk to the front door, and try to leave.' });
      return;
    }
    if (s.scene === 'P2-S002' && s.line === 3 && !s.events.includes('screens-seen')) {
      set({ dialogue: false, notice: 'Inspect a glowing computer screen.' });
      return;
    }
    if (s.scene === 'P2-S002' && s.line === 3 && !s.events.includes('transfer-notice')) {
      useOpening.setState({
        system: 'Unknown arrival detected. TRANSFER INITIALIZING. Please remain inside the transfer field.',
      });
      return;
    }
    if (s.scene === 'P2-S005' && s.line === 4 && !s.events.includes('platform')) {
      set({ dialogue: false, notice: 'Pip has finished. Walk onto the glowing Roleforge platform.' });
      return;
    }
    if (s.scene === 'P2-S006' && s.line === 0 && !useOpening.getState().named) return;
    s.event('dialogue-next');
    if (get().journey.phase === 'completion') return;
    if (s.line < rows.length - 1) {
      const gate = dialogueGate(rows[s.line + 1].id, s.network, s.events);
      if (gate) {
        set({ notice: gate });
        return;
      }
      set({ line: s.line + 1, history: [...new Set([...s.history, rows[s.line + 1].id])] });
      get().persist();
      return;
    }
    set({ seenScenes: [...new Set([...s.seenScenes, s.scene])], dialogue: false });
    if (s.journey.phase === 'reveal') {
      const done = [...new Set([...s.journey.storyDone, s.level])];
      set({ journey: { ...s.journey, storyDone: done } });
      if (s.level === 'L12') {
        transition(() => {
          set({ journey: { ...get().journey, phase: 'ending', location: 'concourse' } });
          get().enterScene('END-S01');
        });
      } else if (s.level === 'L00') {
        set({ level: 'L01', journey: { ...get().journey, phase: 'briefing', pending: 'L01' } });
        get().enterScene('L01-S01');
      } else {
        const level = nextLevel(s.level)!;
        transition(() => {
          set({
            level,
            journey: { ...get().journey, phase: 'briefing', location: destination(level), pending: level },
          });
          get().enterScene(story.scenes.find((x) => x.chapter === level)!.id);
          get().persist();
        });
      }
      get().persist();
      return;
    }
    if (s.journey.phase === 'briefing') {
      get().offer(s.level);
      return;
    }
    if (s.scene.startsWith('P2-')) {
      const pro = story.scenes.filter((x) => x.chapter === 'PROLOGUE');
      const idx = pro.findIndex((x) => x.id === s.scene);
      const target = pro[idx + 1]?.id || 'L00-S01';
      if (target === 'L00-S01') {
        get().offer('L00');
        return;
      }
      if (s.scene === 'P2-S003' || target === 'P2-S003') transition(() => s.enterScene(target));
      else s.enterScene(target);
      return;
    }
    if (s.scene === 'END-S04') {
      set({ notice: 'Your journey is saved. The next connection awaits.', panel: 'pause' });
      s.persist();
      return;
    }
    if (s.scene === 'END-S01') {
      set({ panel: 'results', notice: 'The Roleforge offers a choice. Stay, or return home.' });
      return;
    }
    if (s.scene === 'END-S02' || s.scene === 'END-S03') {
      set({ flags: [...s.flags, s.scene === 'END-S02' ? 'ENDING_STAY' : 'ENDING_HOME'] });
      s.enterScene('END-S04');
      return;
    }
    const scenes = story.scenes.filter((x) => x.chapter === s.level),
      index = scenes.findIndex((x) => x.id === s.scene);
    const next = scenes[index + 1];
    if (
      next &&
      !/return|reveal|archive note|warning of|rejection record|rejected plan|signature|low point|archived voice|assignment system|true identity/i.test(
        next.title,
      )
    ) {
      s.enterScene(next.id);
    } else {
      set({ notice: 'Explore the workstations. SIGNAL tracks your practical objectives.', panel: 'signal' });
    }
  },
  previous: () => {
    set({ line: Math.max(0, get().line - 1) });
    get().event('dialogue-prev');
    get().persist();
  },
  minimize: () => set({ dialogue: false }),
  restore: () => {
    if (['completion', 'invitation'].includes(get().journey.phase)) {
      get().open('signal');
      return;
    }
    set({ dialogue: true });
    if (typeof window !== 'undefined') window.dispatchEvent(new Event('netvrse-focus-dialogue'));
    get().event('dialogue-restore');
  },
  enterScene: (id) => {
    const record = story.scenes.find((x) => x.id === id);
    if (!record && id !== 'L00-RETURN') return;
    if (
      get().mode === 'student' &&
      id === revelation(get().level) &&
      get().level !== 'L00' &&
      get().journey.phase !== 'reveal'
    )
      return;
    if (get().mode === 'professor') {
      useTeachingDemo.getState().cancel();
      // A scene jump previews authored story; entering a chapter starts its teaching lesson.
      set({ teachingPreview: false });
    }
    if (record && /Scored DIY/i.test(record.title) && get().journey.phase === 'training')
      get().beginAttempt();
    if (get().scene !== id) useWindows.getState().closeForTravel();
    set({ scene: id, line: 0, dialogue: true, panel: null });
    get().talk(id);
  },
  takeCable: (type = 'straight') => {
    const id = `CAB-${Date.now().toString(36)}-${get().network.cables.length + 1}`;
    get().mutate(
      (n) => n.cables.push({ id, a: null, b: null, type }),
      'Cable ready. Select the first Ethernet socket.',
    );
    set({ held: { cable: id, side: 'a' } });
  },
  snap: (end) => {
    const s = get();
    s.event('port');
    if (!s.held) {
      s.event(`port-inspected:${end.device}:${end.port}`);
      s.select(end.device);
      const cable = s.network.cables.find((c) =>
        [c.a, c.b].some((e) => e?.device === end.device && e.port === end.port),
      );
      set({
        notice: cable
          ? `${end.device} / ${end.port}: ${linkUp(s.network, cable) ? 'LINK UP' : 'LINK DOWN'} via ${cable.id}. Inspect both endpoints in Link Inspector.`
          : `${end.device} / ${end.port}. Take a cable from Inventory to connect this socket.`,
      });
      return;
    }
    let error: string | null = null;
    s.mutate((n) => {
      error = attach(n, s.held!.cable, s.held!.side, end);
    });
    if (error) {
      get().mistake();
      set({ notice: error });
      return;
    }
    const c = get().network.cables.find((c) => c.id === s.held!.cable)!;
    if (wrongCable(s.level, get().network, c.id)) get().mistake();
    set({
      held: c.a && c.b ? null : { cable: c.id, side: c.a ? 'b' : 'a' },
      notice:
        c.a && c.b
          ? 'Physical link attached. Inspect its status or run a network test.'
          : 'First end attached. Select a free socket on another device.',
    });
    s.evaluate();
  },
  detach: (id, side) => {
    get().mutate((n) => {
      const c = n.cables.find((c) => c.id === id);
      if (c) c[side] = null;
    }, 'Connector detached. Select a free port to reconnect.');
    set({ held: { cable: id, side } });
    get().event('disconnect');
  },
  command: (input) => {
    const s = get(),
      id = s.selected;
    if (!id) return;
    const c = clone(s.console[id] || freshConsole());
    let output = '',
      successfulTest = false;
    s.mutate((n) => {
      const r = execute(n, id, c, input);
      output = r.text;
      successfulTest = !!r.result?.ok;
      if (r.text.startsWith('%') && isConfigurationCommand(input)) get().mistake();
    });
    if (
      get().invalid === s.invalid &&
      !output.startsWith('%') &&
      isConfigurationCommand(input) &&
      repeatedCommandMistake(s.level, get().network, id, c.selected, input)
    )
      get().mistake();
    c.log.push(`> ${input}`, output);
    set({ console: { ...get().console, [id]: c }, notice: output.split('\n')[0] });
    if (input.trim() === 'hostname') s.event('hostname');
    if (/^(ping|tracert|traceroute) /i.test(input) && successfulTest) s.event('network-test');
  },
  hint: (requestedRung, task) => {
    if (!toolsAvailable(get().mode, get().scene, get().line)) return;
    const s = get(),
      rung =
        typeof requestedRung === 'number'
          ? Math.max(1, Math.min(3, requestedRung))
          : Math.min(3, s.hints.length + 1);
    const hint = taskHint(s.level, s.network, s.events, s.report, rung, task);
    set({
      hints:
        s.level === 'L00' || !s.attemptActive || s.mode !== 'student' || s.journey.phase !== 'training'
          ? s.hints
          : [...s.hints, rung],
      notice:
        teachingActive(s) && (!task || task === 'teaching-step') && currentTeaching(s)
          ? teachingHint(currentTeaching(s)!, rung).text
          : hint.text,
      panel: 'signal',
    });
    s.event('hint');
    useWindows.getState().open('work');
  },
  persist: () => {
    if (useTeachingDemo.getState().active) return;
    const s = get();
    const data = {
      teachingPreview: s.mode === 'professor' && !!s.teachingPreview,
      journey: s.journey,
      attemptActive: s.attemptActive,
      attempts: s.attempts,
      version: 1,
      mode: s.mode,
      level: s.level,
      scene: s.scene,
      line: s.line,
      network: s.network,
      events: s.events,
      dialogue: s.dialogue,
      hints: s.hints,
      invalid: s.invalid,
      report: s.report,
      completed: s.completed,
      ratings: s.ratings,
      history: s.history,
      seenScenes: s.seenScenes,
      flags: s.flags,
      console: s.console,
    };
    try {
      localStorage.setItem(`netvrse-new-save-${s.mode}`, JSON.stringify(data));
    } catch {
      set({ notice: 'Save failed: browser storage is unavailable or full.' });
    }
  },
  save: () => {
    get().event('save');
    get().persist();
    set({ notice: 'Checkpoint saved on this browser.' });
  },
  load: (mode = 'student') => {
    useTeachingDemo.getState().cancel();
    try {
      const data = JSON.parse(localStorage.getItem(`netvrse-new-save-${mode}`) || 'null');
      const validated = parseSave(data);
      if (!story.levels.some((l) => l.id === validated.level) && mode !== 'freeplay') throw Error();
      const journey = validated.journey || legacyJourney(validated);
      useWindows.getState().closeForTravel();
      set({
        ...validated,
        journey,
        attemptActive: validated.attemptActive ?? false,
        attempts: validated.attempts || {},
        screen: 'game',
        teachingPreview:
          mode === 'professor' &&
          (validated.teachingPreview ?? (!validated.attemptActive && journey.phase === 'training')),
        panel: journey.phase === 'completion' || journey.phase === 'invitation' ? 'signal' : null,
        dialogue:
          mode !== 'freeplay' &&
          !['completion', 'invitation'].includes(journey.phase) &&
          (validated.dialogue ?? true),
        held: null,
        resultShown: journey.phase === 'completion',
        notice: 'Checkpoint restored.',
      });
      if (
        mode === 'student' &&
        validated.level === 'L01' &&
        journey.phase === 'training' &&
        !validated.flags.includes(teachingCompletionFlag('L01')) &&
        (validated.attemptActive || validated.flags.includes('L01_GUIDED_COMPLETE'))
      ) {
        if (!localStorage.getItem('netvrse-before-l01-lab2'))
          localStorage.setItem('netvrse-before-l01-lab2', JSON.stringify(data));
        set({
          attemptActive: false,
          network: makeScenario('L01'),
          console: {},
          events: [],
          hints: [],
          invalid: 0,
          report: '',
          dialogue: true,
          resultShown: false,
          flags: get().flags.filter((f) => f !== 'L01_GUIDED_COMPLETE'),
          notice:
            'L01 hands-on lab v2 is ready. Your previous checkpoint was backed up; best scores and story progress are preserved. Follow the new guided conversation first.',
        });
      }
      if (journey.phase === 'completion' || journey.phase === 'invitation')
        useWindows.getState().open('signal');
    } catch {
      set({ notice: 'No valid checkpoint is available for this mode.' });
    }
  },
  setSettings: (p) => {
    const settings = settingsSchema.parse({ ...get().settings, ...p });
    set({ settings });
    localStorage.setItem('netvrse-new-settings', JSON.stringify(settings));
  },
  action: (name) => {
    const s = get();
    if (name === 'stand') {
      get().event('stood');
      set({ cameraAction: { id: s.cameraAction.id + 1, kind: 'stand' } });
      return;
    }
    if (name === 'next') s.next();
    else if (name === 'previous') s.previous();
    else if (name === 'tablet') s.open('tablet');
    else if (name === 'hint') s.hint();
    else if (name === 'interact') {
      if (s.scene === 'P2-S002') {
        if (!s.events.includes('stood')) {
          s.action('stand');
          return;
        }
        const target = useOpening.getState().target;
        if (target === 'door' && s.events.includes('door-near')) {
          s.event('door-tried');
          set({ notice: 'The door is locked. Aim at a changing monitor and press Trigger.', dialogue: true });
          return;
        }
        if (target === 'monitor' && s.events.includes('door-tried')) {
          s.event('screens-seen');
          s.restore();
          s.next();
          return;
        }
        set({ notice: 'Aim at the front door or a monitor, then press Trigger (E).' });
        return;
      }

      if (s.selected) s.select(s.selected);
      else s.talk();
    } else if (name === 'grip') {
      set({
        cube: !s.cube,
        notice: s.cube ? 'Training cube placed on the table.' : 'Training cube picked up.',
      });
      if (s.cube) s.event('cube');
    } else {
      set({ cameraAction: { id: s.cameraAction.id + 1, kind: name } });
      if (name === 'teleport' || name === 'recenter') s.event('move');
    }
  },
  spawn: (kind) => {
    if (get().mode !== 'freeplay') return;
    const count = get().network.devices.length,
      id = `${kind.toUpperCase()}-${count + 1}`;
    get().mutate((n) =>
      n.devices.push(
        device(
          id,
          kind,
          kind === 'switch'
            ? ['FA0/1', 'FA0/2', 'FA0/3', 'G0/1']
            : kind === 'router'
              ? ['G0/0', 'G0/1', 'G0/2']
              : ['ETH0'],
          [((count % 4) - 1.5) * 3, 0, Math.floor(count / 4) * 3],
        ),
      ),
    );
  },
  mistake: () => {
    const s = get();
    if (s.mode === 'student' && s.level !== 'L00' && s.attemptActive && s.journey.phase === 'training')
      set({ invalid: s.invalid + 1 });
  },
  beginAttempt: () => {
    if (get().attemptActive || get().level === 'L00') return;
    if (get().mode === 'student' || get().teachingPreview) {
      if (!get().flags.includes(teachingCompletionFlag(get().level))) {
        set({
          dialogue: true,
          notice: 'Complete the guided teaching conversation and its required practical actions before DIY.',
        });
        return;
      }
      set({
        network: makeScenario(get().level),
        console: {},
        events: [],
        held: null,
        selected: '',
        report: '',
        resultShown: false,
        dialogue: false,
      });
    }
    set({ attemptActive: true, hints: [], invalid: 0 });
    if (get().mode === 'student' || get().teachingPreview) {
      set({ panel: 'work' });
      useWindows.getState().open('work');
    }
    get().evaluate();
    get().persist();
  },
  retryAttempt: () => {
    const s = get();
    if (
      (s.mode !== 'student' && !s.teachingPreview) ||
      s.level === 'L00' ||
      !s.flags.includes(teachingCompletionFlag(s.level)) ||
      !['training', 'completion'].includes(s.journey.phase)
    )
      return;
    set({ attemptActive: false, resultShown: false, journey: { ...s.journey, phase: 'training' } });
    get().beginAttempt();
    get().persist();
    get().open('work');
  },
  repeatTeaching: () => {
    useTeachingDemo.getState().cancel();
    const s = get();
    if (
      (s.mode !== 'student' && !s.teachingPreview) ||
      s.level === 'L00' ||
      !['training', 'completion'].includes(s.journey.phase)
    )
      return;
    set({
      network: makeScenario(s.level),
      console: {},
      events: [],
      held: null,
      selected: '',
      report: '',
      hints: [],
      invalid: 0,
      resultShown: false,
      attemptActive: false,
      dialogue: true,
      flags: s.flags.filter(
        (f) => f !== teachingCompletionFlag(s.level) && (s.level !== 'L01' || f !== 'L01_GUIDED_COMPLETE'),
      ),
      journey: { ...s.journey, phase: 'training' },
      notice: 'Part 1 — Guided teaching. We will solve the full work order together, one action at a time.',
    });
    get().persist();
  },
  offer: (level) => {
    if (get().journey.phase === 'invitation' && get().journey.pending === level) {
      get().open('signal');
      return;
    }
    set({
      journey: { ...get().journey, phase: 'invitation', pending: level },
      panel: 'signal',
      dialogue: false,
    });
    useWindows.getState().open('signal');
    get().persist();
  },
  enterTraining: () => {
    const s = get(),
      level = s.journey.pending;
    if (!level || useOpening.getState().busy) return;
    transition(() => {
      set({
        level,
        flags: level === 'L01' ? get().flags.filter((f) => f !== 'L01_GUIDED_COMPLETE') : get().flags,
        network: makeScenario(level),
        console: {},
        events: [],
        hints: [],
        invalid: 0,
        report: '',
        held: null,
        resultShown: false,
        attemptActive: false,
        journey: { ...get().journey, phase: 'training', location: 'training', pending: null },
        dialogue: false,
        panel: null,
      });
      const scenes = story.scenes.filter((x) => x.chapter === level);
      get().enterScene(level === 'L00' ? scenes[0].id : scenes[1]?.id || scenes[0].id);
      if (get().mode === 'professor')
        set({ teachingPreview: true, flags: get().flags.filter((f) => f !== teachingCompletionFlag(level)) });
      get().persist();
    });
  },
  returnToStory: () => {
    const s = get();
    if (s.journey.phase !== 'completion' || useOpening.getState().busy) return;
    transition(() => {
      set({
        journey: { ...get().journey, phase: 'reveal', location: destination(s.level), pending: null },
        panel: null,
        selected: '',
        held: null,
      });
      get().enterScene(revelation(s.level));
      get().persist();
    });
  },
  evaluate: () => {
    const s = get();
    if (
      s.mode === 'freeplay' ||
      s.resultShown ||
      s.journey.phase !== 'training' ||
      (s.level !== 'L00' && !s.attemptActive)
    )
      return;
    const rows = checks(s.level, s.network, s.events, s.report);
    if (!rows.length || !rows.every((c) => c.pass)) return;
    const result = score(true, s.hints, s.invalid);
    set({
      resultShown: true,
      dialogue: false,
      panel: 'signal',
      journey: { ...s.journey, phase: 'completion' },
      completed: s.mode === 'student' ? [...new Set([...s.completed, s.level])] : s.completed,
      ratings:
        s.mode === 'student' && s.level !== 'L00'
          ? { ...s.ratings, [s.level]: Math.max(s.ratings[s.level] || 0, result.stars) }
          : s.ratings,
      attempts:
        s.mode === 'student' && s.level !== 'L00'
          ? {
              ...s.attempts,
              [s.level]: {
                points: result.points,
                stars: result.stars,
                mistakes: s.invalid,
                hints: s.hints.length,
              },
            }
          : s.attempts,
      flags: [...new Set([...s.flags, `${s.level}_COMPLETE`])],
    });
    useWindows.getState().open('signal');
    get().persist();
  },
}));
export { story };

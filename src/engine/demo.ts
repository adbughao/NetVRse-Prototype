import { useWindows, withDemoWindows } from '../windows';
import {
  captureCheckpoint,
  restoreCheckpoint,
  configurationFingerprint,
  checkpointResult,
  type Checkpoint,
} from './demoCheckpoint';
import { explainAction } from './demoTeaching';
import { create } from 'zustand';
import { useOpening } from '../opening';
import { useGame } from '../store';
import { makeScenario } from './scenarios';
import { clone, getDevice, ping, requestLease, resolve, type Network } from './network';
export type Step = {
  id: string;
  label: string;
  explanation: string;
  speaker: string;
  target?: { device?: string; port?: string; control?: string };
  run: () => void;
};
export function plan(level: string): Step[] {
  const steps: Step[] = [];
  const add = (label: string, run: () => void, target?: Step['target']) => {
    const device = makeScenario(level, true).devices.find((d) => label.includes(d.id));
    steps.push({
      id: `${level}-DEMO-${steps.length + 1}`,
      label,
      run: () => withDemoWindows(run),
      explanation: explainAction(label, level),
      speaker: /DNS|records|resolve/i.test(label)
        ? 'MIRA'
        : /DHCP|lease|pool/i.test(label)
          ? 'DOTTI'
          : ['L03', 'L04', 'L10', 'L12'].includes(level)
            ? 'ROUX'
            : level === 'L00'
              ? 'SIGNAL'
              : 'SWI',
      target: target || { device: device?.id, port: device?.ports.find((p) => label.includes(p.id))?.id },
    });
  };
  const addCommand = (id: string, cmd: string) => {
    const prefixes: Record<string, string> = {
      'ip address ': 'address',
      'ip route ': 'route',
      'ipv6 route ': 'ipv6 route',
      'ip helper-address ': 'helper',
      'hostname ': 'hostname',
      'enable secret ': 'enable secret',
      'interface ': 'interface',
      'ping ': 'ping',
      'tracert ': 'tracert',
    };
    const prefix = Object.keys(prefixes).find((p) => cmd.startsWith(p));
    const template = prefix ? prefixes[prefix] : cmd === 'copy running-config startup-config' ? 'save' : cmd,
      value = prefix ? cmd.slice(prefix.length) : '';
    add(
      `Select ${cmd} in ${id} Command Generator`,
      () => {
        useWindows.setState({
          generators: { ...useWindows.getState().generators, [id]: { template, value } },
        });
        useWindows.getState().open('device', id, 'generator');
      },
      { device: id, control: 'generator' },
    );
    add(
      `Copy ${cmd} to ${id} terminal`,
      () => {
        useWindows.setState({ drafts: { ...useWindows.getState().drafts, [id]: cmd } });
        useWindows.getState().open('device', id, 'terminal');
      },
      { device: id, control: 'copy' },
    );
    add(
      `Execute ${id}: ${cmd}`,
      () => {
        useGame.setState({ selected: id });
        g().command(cmd);
        useWindows.getState().open('device', id, 'terminal');
      },
      { device: id, control: 'execute' },
    );
  };

  const g = () => useGame.getState();
  const gold = makeScenario(level, true);
  add('Inspect the work order and start the practical demonstration', () => {
    g().open('work');
    g().beginAttempt();
  });
  if (level === 'L00') {
    add('Advance tutorial dialogue', () => g().next());
    add('Revisit the previous tutorial line', () => g().previous());
    add('Minimize the dialogue', () => g().minimize());
    add('Restore the exact conversation', () => g().restore());
    add('Use the movement controller', () => g().action('teleport'));
    add('Pick up the training cube', () => g().action('grip'));
    add('Place the training cube', () => g().action('grip'));
    add('Inspect PC-01 and its Ethernet socket', () => {
      g().select('PC-01');
      g().snap({ device: 'PC-01', port: 'ETH0' });
    });
    add('Execute PC-01: hostname', () => {
      g().select('PC-01');
      g().command('hostname');
    });
    add('Open Tool Tablet', () => g().open('tablet'));
    add('Open the Authority Handbook', () => g().open('handbook'));
  }
  if (level === 'L12')
    for (const [id, label] of [
      ['A-02', 'physical cable'],
      ['C-01', 'host gateway'],
      ['SW-B', 'trunk VLAN allowance'],
      ['R3', 'return route'],
      ['R2', 'DHCP relay'],
      ['S-C', 'DNS A record'],
    ])
      add(`Diagnose ${id}: ${label}`, () => {
        g().select(id);
        useWindows.getState().open('work');
        const device = getDevice(g().network, id);
        useGame.setState({
          notice: `Observed ${id} (${label}): ${JSON.stringify({ ports: device.ports, gateway: device.gateway, routes: device.routes, records: device.records, cables: g().network.cables.filter((c) => c.a?.device === id || c.b?.device === id) })}`,
        });
      });
  for (const cable of gold.cables) {
    let id = '';
    add(`Inspect cable for ${cable.a!.device} ↔ ${cable.b!.device}`, () => {
      const existing = g().network.cables.find(
        (c) =>
          JSON.stringify(c.a) === JSON.stringify(cable.a) && JSON.stringify(c.b) === JSON.stringify(cable.b),
      );
      if (existing) {
        id = existing.id;
        g().open('links');
        return;
      }
      g().mutate((n) => {
        for (const c of n.cables)
          for (const side of ['a', 'b'] as const)
            if ([cable.a, cable.b].some((e) => JSON.stringify(e) === JSON.stringify(c[side]))) c[side] = null;
      });
      g().takeCable();
      id = g().held!.cable;
      g().open('inventory');
    });
    for (const side of ['a', 'b'] as const) {
      const endpoint = cable[side]!;
      add(`Attach end ${side.toUpperCase()}: ${endpoint.device} / ${endpoint.port}`, () => {
        g().select(endpoint.device);
        const c = g().network.cables.find((c) => c.id === id)!;
        if (JSON.stringify(c[side]) !== JSON.stringify(endpoint)) {
          useGame.setState({ held: { cable: id, side } });
          g().snap(endpoint);
        }
        if (side === 'b') g().open('links');
      });
    }
  }
  if (level === 'L00') {
    add('Inspect the live link, detach one connector and observe it go down', () => {
      g().open('links');
      const c = g().network.cables.find((c) => c.a && c.b)!;
      g().detach(c.id, 'b');
    });
    add('Reconnect the connector and request a tutorial hint', () => {
      g().snap({ device: 'SW-01', port: 'ETH1' });
      g().hint();
    });
    add('Save the tutorial checkpoint', () => g().save());
    return steps;
  }
  for (const d of gold.devices) {
    const initial = makeScenario(level).devices.find((q) => q.id === d.id)!;
    for (const p of d.ports) {
      const old = initial.ports.find((q) => q.id === p.id);
      if (JSON.stringify(old) === JSON.stringify(p)) continue;
      add(`Configure ${d.id} / ${p.id} using the device interface editor`, () => {
        g().select(d.id);
        g().mutate((n) => {
          const device = getDevice(n, d.id);
          const i = device.ports.findIndex((q) => q.id === p.id);
          if (i < 0) device.ports.push(clone(p));
          else device.ports[i] = clone(p);
        });
      });
    }
    if (d.kind === 'switch' || d.kind === 'router') {
      add(`Inspect ${d.id}`, () => g().select(d.id));
      add(`Open the console for ${d.id}`, () => useWindows.getState().open('device', d.id, 'terminal'));
      for (const cmd of [
        'enable',
        'configure terminal',
        `hostname ${d.hostname}`,
        ...(d.secret ? [`enable secret ${d.secret}`] : []),
        ...(d.ssh ? ['ip ssh version 2'] : []),
        'end',
      ])
        addCommand(d.id, cmd);
    }
    for (const field of ['gateway', 'dns', 'http', 'records', 'ssid', 'password', 'pool'] as const)
      if (JSON.stringify(d[field]) !== JSON.stringify(initial[field]))
        add(`Apply ${d.id} ${field} settings`, () => {
          g().select(d.id);
          g().mutate((n) => Object.assign(getDevice(n, d.id), { [field]: clone(d[field]) }));
        });
    for (const route of d.routes.filter(
      (r) => !initial.routes.some((q) => JSON.stringify(q) === JSON.stringify(r)),
    ))
      for (const cmd of [
        'enable',
        'configure terminal',
        `ip route ${route.network} ${route.mask} ${route.via}`,
        'end',
      ])
        addCommand(d.id, cmd);
    for (const route of d.routes6.filter(
      (r) => !initial.routes6.some((q) => JSON.stringify(q) === JSON.stringify(r)),
    ))
      for (const cmd of [
        'enable',
        'configure terminal',
        `ipv6 route ${route.network}/${route.mask} ${route.via}`,
        'end',
      ])
        addCommand(d.id, cmd);
    if (d.kind === 'router' || d.kind === 'switch')
      for (const cmd of ['end', 'copy running-config startup-config']) addCommand(d.id, cmd);
  }

  if (gold.allocations)
    add('Allocate aligned, non-overlapping VLSM networks', () => {
      g().open('work');
      g().mutate((n) => (n.allocations = clone(gold.allocations)));
    });
  if (gold.wireless)
    add('Associate the wireless client using the configured SSID and key', () =>
      g().mutate((n) => (n.wireless = clone(gold.wireless))),
    );
  if (['L08', 'L11', 'L12'].includes(level))
    add(
      level === 'L08'
        ? 'Renew the client lease through the local DHCP server'
        : 'Renew the client lease through the remote DHCP server and relay',
      () => {
        const id = level === 'L08' ? 'PC-01' : 'B-01';
        g().select(id);
        g().command('ipconfig /renew');
      },
    );
  for (const a of gold.devices.filter((d) => d.kind === 'pc'))
    for (const b of gold.devices.filter((d) => d.kind === 'pc'))
      if (a.id !== b.id && b.ports[0].ip) {
        addCommand(a.id, `ping ${b.ports[0].ip}`);
        addCommand(a.id, `tracert ${b.ports[0].ip}`);
      }
  if (level === 'L04') addCommand('PC-01', 'ping 2001:db8:80:1::1');
  if (level === 'L11') addCommand('A-01', 'ping 2001:db8:80:3::20');
  if (level === 'L09') addCommand('LAPTOP-01', 'ping 192.168.9.1');
  if (gold.devices.some((d) => d.kind === 'server'))
    add('Resolve the archive, test IP reachability, and verify its HTTP service', () => {
      g().mutate((n) => {
        const client = n.devices.find((d) => d.kind === 'pc')!,
          server = n.devices.find((d) => d.kind === 'server')!;
        const result = resolve(n, client.id, 'archive.netvrse.test');
        if (result.ok && result.address && ping(n, client.id, result.address).ok && server.http)
          g().event('web');
      });
    });
  if (['L06', 'L12'].includes(level))
    add('Record the demonstrated symptom, test, repair and verified result', () => {
      useGame.setState({
        report:
          'Symptom: network service failure\nHypothesis: authored configuration faults\nTest: recorded network diagnostics\nChange: demonstrated cable and configuration repairs\nVerification: request/return paths and archive service tested',
      });
      g().evaluate();
    });
  add('Verify every required network objective', () => g().evaluate());
  return steps;
}
export type PlaybackStatus = 'idle' | 'manual' | 'playing' | 'paused' | 'inspecting' | 'complete';
type Entry = { id: string; label: string; explanation: string; speaker: string; result: string };
let handle: ReturnType<typeof setTimeout> | undefined;
export const useDemo = create<{
  scenarioLevel: string;
  steps: Step[];
  index: number;
  running: boolean;
  status: PlaybackStatus;
  label: string;
  result: string;
  history: Entry[];
  checkpoints: Checkpoint[];
  needsRestore: boolean;
  target: Step['target'];
  start: () => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  stopInspect: () => void;
  resume: () => void;
  restore: () => void;
  restart: () => void;
  replay: () => void;
  skip: () => void;
  reset: () => void;
}>((set, get) => {
  const allowed = () =>
    useGame.getState().mode === 'professor' &&
    !useGame.getState().teachingPreview &&
    useGame.getState().level === get().scenarioLevel &&
    ['training', 'completion'].includes(useGame.getState().journey.phase) &&
    !useOpening.getState().busy;
  const halt = () => {
    clearTimeout(handle);
    handle = undefined;
  };
  const initialize = () => {
    if (useGame.getState().mode !== 'professor' || useOpening.getState().busy) return;
    halt();
    const level = useGame.getState().level;
    useGame.getState().start('professor', level);
    useGame.setState({ teachingPreview: false, dialogue: false });
    const steps = plan(level);
    set({
      scenarioLevel: level,
      steps,
      index: 0,
      running: false,
      status: 'manual',
      label: 'Ready — click Next Step to begin',
      result: 'No actions have been executed.',
      history: [],
      checkpoints: [captureCheckpoint()],
      needsRestore: false,
      target: steps[0]?.target,
    });
  };
  const diverged = () => {
    const checkpoint = get().checkpoints[get().index];
    return (
      !!checkpoint && configurationFingerprint(captureCheckpoint()) !== configurationFingerprint(checkpoint)
    );
  };
  return {
    scenarioLevel: '',
    steps: [],
    index: 0,
    running: false,
    status: 'idle',
    label: 'Ready',
    result: '',
    history: [],
    checkpoints: [],
    needsRestore: false,
    target: undefined,
    start: initialize,
    restart: initialize,
    reset: initialize,
    next: () => {
      halt();
      if (!allowed()) {
        set({ running: false });
        return;
      }
      const s = get();
      if (s.index >= s.steps.length) {
        set({ running: false, status: 'complete' });
        return;
      }
      if (diverged()) {
        set({
          running: false,
          status: 'inspecting',
          needsRestore: true,
          result:
            'The configuration changed while inspecting. Restore the saved checkpoint before continuing.',
        });
        return;
      }
      const step = s.steps[s.index],
        before = s.checkpoints[s.index];
      try {
        if (s.checkpoints[s.index + 1]) restoreCheckpoint(s.checkpoints[s.index + 1]);
        else step.run();
      } catch (error) {
        restoreCheckpoint(before);
        set({
          running: false,
          status: 'paused',
          result: `Step could not finish: ${String(error)}. The previous safe checkpoint has been restored.`,
        });
        return;
      }
      const after = captureCheckpoint();
      const entry = s.history[s.index] || {
        id: step.id,
        label: step.label,
        explanation: step.explanation,
        speaker: step.speaker,
        result: checkpointResult(before, after),
      };
      const checkpoints = [...s.checkpoints];
      checkpoints[s.index + 1] = after;
      const history = [...s.history];
      history[s.index] = entry;
      const index = s.index + 1,
        complete = index === s.steps.length;
      set({
        index,
        label: step.label,
        result: entry.result,
        history,
        checkpoints,
        target: step.target,
        status: complete ? 'complete' : s.running ? 'playing' : 'manual',
        running: s.running && !complete,
        needsRestore: false,
      });
      if (complete) {
        if (useGame.getState().journey.phase === 'completion') useGame.getState().open('signal');
      } else if (s.running) handle = setTimeout(() => get().next(), 1600);
    },
    previous: () => {
      halt();
      if (!allowed() || get().index <= 1) return;
      const index = get().index - 1,
        snapshot = get().checkpoints[index],
        entry = get().history[index - 1];
      restoreCheckpoint(snapshot);
      set({
        index,
        running: false,
        status: 'manual',
        label: entry.label,
        result: entry.result,
        target: get().steps[index - 1]?.target,
        needsRestore: false,
      });
    },
    pause: () => {
      halt();
      set({
        running: false,
        status: get().index === get().steps.length && get().steps.length ? 'complete' : 'paused',
      });
    },
    play: () => {
      if (!allowed() || get().index >= get().steps.length) return;
      if (diverged()) {
        set({ needsRestore: true, status: 'inspecting', running: false });
        return;
      }
      set({ running: true, status: 'playing' });
      get().next();
    },
    stopInspect: () => {
      halt();
      set({ running: false, status: 'inspecting', needsRestore: false });
    },
    resume: () => {
      if (!allowed()) return;
      if (diverged()) {
        set({
          needsRestore: true,
          status: 'inspecting',
          running: false,
          result:
            'Your manual edits are preserved. Restore the demonstration checkpoint to safely resume the planned sequence.',
        });
        return;
      }
      set({ status: 'manual', needsRestore: false, running: false });
    },
    restore: () => {
      if (!allowed() || !get().checkpoints[get().index]) return;
      restoreCheckpoint(get().checkpoints[get().index]);
      set({
        needsRestore: false,
        status: 'manual',
        running: false,
        result: 'Demonstration checkpoint restored. Next Step resumes at the next unfinished action.',
      });
    },
    replay: () => {
      halt();
      if (!allowed() || !get().index) return;
      const s = get(),
        index = s.index - 1;
      restoreCheckpoint(s.checkpoints[index]);
      set({ index, running: false, status: 'manual' });
      get().next();
    },
    skip: () => {
      halt();
      if (!allowed()) return;
      set({ running: false, status: 'manual' });
      while (get().index < get().steps.length) {
        const i = get().index;
        get().next();
        if (get().index === i) break;
      }
    },
  };
});

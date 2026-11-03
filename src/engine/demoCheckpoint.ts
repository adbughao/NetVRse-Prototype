import { useGame, type Game } from '../store';
import { useOpening } from '../opening';
import { useWindows, type FloatingWindow } from '../windows';
import { clone, linkUp } from './network';
import { captureView, restoreView } from '../controls/viewpoint';
import { teachingActive } from './teachingConversation';
export interface Checkpoint {
  game: Partial<Game>;
  opening: Record<string, unknown>;
  windows: {
    items: FloatingWindow[];
    drafts: Record<string, string>;
    generators: Record<string, { template: string; value: string }>;
  };
  view: ReturnType<typeof captureView>;
  save: string | null;
}
export function captureCheckpoint(): Checkpoint {
  const game = clone(
    Object.fromEntries(Object.entries(useGame.getState()).filter(([, v]) => typeof v !== 'function')),
  ) as Partial<Game>;
  const opening = clone(
    Object.fromEntries(Object.entries(useOpening.getState()).filter(([, v]) => typeof v !== 'function')),
  );
  const w = useWindows.getState();
  return {
    game,
    opening,
    windows: clone({ items: w.items, drafts: w.drafts, generators: w.generators }),
    view: captureView(),
    save: localStorage.getItem('netvrse-new-save-professor'),
  };
}
export function restoreCheckpoint(snapshot: Checkpoint, teaching = false) {
  const currentGame = useGame.getState();
  if (
    teaching
      ? !teachingActive(currentGame) ||
        currentGame.level !== snapshot.game.level ||
        currentGame.mode !== snapshot.game.mode
      : currentGame.mode !== 'professor'
  )
    return;
  useGame.setState({
    ...clone(snapshot.game),
    mode: teaching ? snapshot.game.mode! : 'professor',
    cameraAction: { id: snapshot.game.cameraAction?.id || 0, kind: 'checkpoint' },
  });
  useOpening.setState(clone(snapshot.opening));
  const current = useWindows.getState();
  const extra = current.items.filter(
    (w) => w.kind === 'professor' && !snapshot.windows.items.some((s) => s.id === w.id),
  );
  useWindows.setState({
    ...clone(snapshot.windows),
    items: [...clone(snapshot.windows.items), ...extra],
    epoch: current.epoch + 1,
  });
  const focused = [...snapshot.windows.items].sort((a, b) => b.z - a.z).find((w) => !w.minimized);
  if (focused) useWindows.getState().focus(focused.id);
  restoreView(snapshot.view);
  if (!teaching) {
    if (snapshot.save === null) localStorage.removeItem('netvrse-new-save-professor');
    else localStorage.setItem('netvrse-new-save-professor', snapshot.save);
  }
}
// Diagnostics may learn MAC/ARP entries and increment revision without changing configuration.
export function configurationFingerprint(snapshot: Checkpoint) {
  const n = clone(snapshot.game.network!);
  n.revision = 0;
  for (const d of n.devices) {
    d.arp = {};
    d.macTable = {};
  }
  return JSON.stringify({
    network: n,
    cube: snapshot.game.cube,
    consoleModes: Object.fromEntries(
      Object.entries(snapshot.game.console || {})
        .filter(([, c]) => c.mode !== 'user' || c.selected !== '')
        .map(([id, c]) => [id, { mode: c.mode, selected: c.selected }]),
    ),
  });
}
export function checkpointResult(before: Checkpoint, after: Checkpoint) {
  const a = before.game,
    b = after.game,
    changes: string[] = [];
  const up = (s: Partial<Game>) => s.network!.cables.filter((c) => linkUp(s.network!, c)).length;
  if (b.notice?.startsWith('Observed ') && b.notice !== a.notice) changes.push(b.notice);
  const links = up(b) - up(a);
  if (links) changes.push(`Active links: ${up(a)} → ${up(b)}.`);
  if (a.network!.cables.length !== b.network!.cables.length)
    changes.push(`Cable inventory in scene: ${a.network!.cables.length} → ${b.network!.cables.length}.`);
  for (const d of b.network!.devices) {
    const prev = a.network!.devices.find((x) => x.id === d.id);
    if (!prev) continue;
    const fields = [
      'hostname',
      'ports',
      'gateway',
      'dns',
      'routes',
      'routes6',
      'pool',
      'http',
      'records',
      'ssid',
      'saved',
    ] as const;
    const changed = fields.filter((k) => JSON.stringify(prev[k]) !== JSON.stringify(d[k]));
    const show = (v: unknown) =>
      v === '' || v === undefined
        ? '(empty)'
        : Array.isArray(v)
          ? v.join(', ')
          : typeof v === 'object'
            ? JSON.stringify(v)
            : String(v);
    for (const field of changed) {
      if (field === 'ports') {
        for (const port of d.ports) {
          const old = prev.ports.find((p) => p.id === port.id);
          if (!old) {
            changes.push(`${d.id} / ${port.id}: logical interface created.`);
            continue;
          }
          for (const key of Object.keys(port) as (keyof typeof port)[])
            if (JSON.stringify(port[key]) !== JSON.stringify(old[key]))
              changes.push(`${d.id} / ${port.id} — ${key}: ${show(old[key])} → ${show(port[key])}.`);
        }
      } else if (field === 'routes' || field === 'routes6') {
        for (const route of d[field])
          if (!prev[field].some((r) => JSON.stringify(r) === JSON.stringify(route)))
            changes.push(`${d.id}: route added — ${route.network} / ${route.mask}, next hop ${route.via}.`);
        for (const route of prev[field])
          if (!d[field].some((r) => JSON.stringify(r) === JSON.stringify(route)))
            changes.push(`${d.id}: route removed — ${route.network} / ${route.mask}, next hop ${route.via}.`);
      } else if (field === 'records') {
        for (const name of new Set([...Object.keys(prev.records), ...Object.keys(d.records)]))
          if (prev.records[name] !== d.records[name])
            changes.push(`${d.id}: DNS ${name}: ${show(prev.records[name])} → ${show(d.records[name])}.`);
      } else if (field === 'pool') {
        for (const key of ['network', 'mask', 'gateway', 'dns', 'excluded'] as const)
          if (JSON.stringify(prev.pool?.[key]) !== JSON.stringify(d.pool?.[key]))
            changes.push(`${d.id} DHCP ${key}: ${show(prev.pool?.[key])} → ${show(d.pool?.[key])}.`);
        for (const mac of new Set([
          ...Object.keys(prev.pool?.leases || {}),
          ...Object.keys(d.pool?.leases || {}),
        ]))
          if (prev.pool?.leases[mac] !== d.pool?.leases[mac])
            changes.push(
              `${d.id} DHCP lease ${mac}: ${show(prev.pool?.leases[mac])} → ${show(d.pool?.leases[mac])}.`,
            );
      } else changes.push(`${d.id} ${field}: ${show(prev[field])} → ${show(d[field])}.`);
    }
  }
  for (const [id, c] of Object.entries(b.console || {})) {
    const old = a.console?.[id];
    if (c.log.length !== (old?.log.length || 0))
      changes.push(`${id}: ${c.log.at(-1) || 'Command accepted.'}`);
  }
  for (const cable of b.network!.cables) {
    const prev = a.network!.cables.find((c) => c.id === cable.id);
    for (const side of ['a', 'b'] as const)
      if (JSON.stringify(prev?.[side]) !== JSON.stringify(cable[side]))
        changes.push(
          `${cable.id} end ${side.toUpperCase()}: ${cable[side] ? `${cable[side]!.device} / ${cable[side]!.port}` : 'detached'}.`,
        );
  }
  if (a.selected !== b.selected) changes.push(`Selected ${b.selected}.`);
  if (a.cube !== b.cube) changes.push(b.cube ? 'Training cube held.' : 'Training cube released.');
  if (a.cameraAction?.id !== b.cameraAction?.id) changes.push(`Controller action: ${b.cameraAction?.kind}.`);
  if (b.journey?.phase === 'completion' && a.journey?.phase !== 'completion')
    changes.push('All mandatory validators passed. Professor completion only; no student awards.');
  return (
    changes.join('\n') ||
    'The requested interface or explanation is now visible; no network configuration was changed.'
  );
}

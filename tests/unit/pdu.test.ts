import { beforeAll, beforeEach, afterEach, it, expect, vi } from 'vitest';
import { makeScenario } from '../../src/engine/scenarios';
import { createPdu } from '../../src/engine/pdu';
import { traceEcho } from '../../src/engine/network';
let game: typeof import('../../src/store').useGame, pdu: typeof import('../../src/pduStore').usePdu;
const memory = new Map<string, string>();
beforeAll(async () => {
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => memory.get(k) || null,
    setItem: (k: string, v: string) => memory.set(k, v),
    removeItem: (k: string) => memory.delete(k),
  });
  game = (await import('../../src/store')).useGame;
  pdu = (await import('../../src/pduStore')).usePdu;
});
beforeEach(() => {
  vi.useFakeTimers();
  pdu.getState().clear();
  memory.clear();
  memory.set('netvrse-new-safety', 'yes');
  game.setState({ screen: 'menu' });
});
afterEach(() => {
  pdu.getState().pause();
  vi.useRealTimers();
});
it('traces exact physical ports on both sides of a switch without mutating the network', () => {
  const n = makeScenario('L01', true),
    before = JSON.stringify(n),
    t = traceEcho(n, 'PC-01', '192.168.1.20');
  expect(t.requestHops.map((h) => `${h.from}/${h.outPort}>${h.to}/${h.inPort}`)).toEqual([
    'PC-01/ETH0>SW-01/ETH1',
    'SW-01/ETH2>PC-02/ETH0',
  ]);
  expect(t.replyHops.map((h) => h.to)).toEqual(['SW-01', 'PC-01']);
  expect(t.requestHops[0].sourceMAC).toBe(t.requestHops[1].sourceMAC);
  expect(JSON.stringify(n)).toBe(before);
});
it('records router frame rewriting while end-to-end packet IP addresses remain stable', () => {
  const n = makeScenario('L03', true),
    r = createPdu(n, 'PC-01', '172.16.20.20', 'test');
  const router = r.events.find((e) => e.device === 'R1' && e.phase === 'request')!;
  expect(router.inFrame?.sourceMAC).toBe(n.devices.find((d) => d.id === 'PC-01')!.mac);
  expect(router.outFrame?.sourceMAC).toBe(n.devices.find((d) => d.id === 'R1')!.mac);
  expect(router.sourceIP).toBe('172.16.10.10');
  expect(router.destinationIP).toBe('172.16.20.20');
  expect(r.ok).toBe(true);
});
it('keeps an asymmetric return-path failure separate from successful request delivery', () => {
  const n = makeScenario('L10', true);
  n.devices.find((d) => d.id === 'R3')!.routes = [];
  const r = createPdu(n, 'A-01', '172.16.30.20', 'return');
  expect(r.events.some((e) => e.action === 'Echo request delivered')).toBe(true);
  expect(r.events.at(-1)).toMatchObject({ device: 'R3', phase: 'reply', drop: true });
  expect(r.ok).toBe(false);
  expect(r.events.some((e) => e.action === 'Echo reply delivered')).toBe(false);
});
it('blocked VLANs and disconnected paths do not invent a destination delivery', () => {
  const vlan = createPdu(makeScenario('L07'), 'PC-HR', '192.168.20.20', 'vlan');
  expect(vlan.ok).toBe(false);
  expect(vlan.events.at(-1)?.drop).toBe(true);
  expect(vlan.events.some((e) => e.device === 'PC-SALES')).toBe(false);
  const n = makeScenario('L01', true);
  n.cables[1].b = null;
  const down = createPdu(n, 'PC-01', '192.168.1.20', 'down');
  expect(down.ok).toBe(false);
  expect(down.events.some((e) => e.action.includes('delivered'))).toBe(false);
});
it('IPv6 PDUs use the IPv6 address family and actual IPv6 paths', () => {
  const r = createPdu(makeScenario('L04', true), 'PC-01', '2001:db8:80:1::1', 'v6');
  expect(r.ok).toBe(true);
  expect(r.events[0].sourceIP).toBe('2001:db8:80:1::20');
  expect(r.events.some((e) => e.phase === 'reply')).toBe(true);
});
it('playback steps, pauses, preserves individual PDU positions and stops on topology changes', () => {
  game.getState().start('freeplay');
  const before = JSON.stringify(game.getState().network),
    events = [...game.getState().events];
  pdu.getState().send('PC-01', '192.168.1.20');
  const first = pdu.getState().active;
  vi.advanceTimersByTime(1100);
  pdu.getState().pause();
  expect(pdu.getState().index).toBe(1);
  vi.advanceTimersByTime(5000);
  expect(pdu.getState().index).toBe(1);
  pdu.getState().send('PC-02', '192.168.1.10');
  pdu.getState().select(first);
  expect(pdu.getState().index).toBe(1);
  expect(JSON.stringify(game.getState().network)).toBe(before);
  expect(game.getState().events).toEqual(events);
  game.getState().mutate((n) => {
    n.cables[0].b = null;
  });
  pdu.getState().play();
  expect(pdu.getState().playing).toBe(false);
  pdu.getState().next();
  expect(pdu.getState().index).toBe(1);
});
it('PDU teaching is available in guided student/professor modes without creating student awards', () => {
  game.getState().start('professor', 'L01');
  pdu.getState().send('PC-01', '192.168.1.20');
  expect(pdu.getState().records).toHaveLength(1);
  expect(game.getState().events).toContain('pdu-sent:L01');
  game.setState({ mode: 'student' });
  pdu.getState().send('PC-01', '192.168.1.20');
  expect(pdu.getState().records).toHaveLength(2);
  expect(memory.get('netvrse-new-save-student')).toBeUndefined();
});

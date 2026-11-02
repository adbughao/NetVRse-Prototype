import { it, expect } from 'vitest';
import { networkJourney } from '../../src/engine/networkJourney';
import { makeScenario } from '../../src/engine/scenarios';
import { ping } from '../../src/engine/network';
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s journey agrees with the real engine and leaves network state untouched',
  (level) => {
    const n = makeScenario(level, true),
      hosts = n.devices.filter((d) => d.kind === 'pc'),
      source = hosts[0],
      target = hosts[1] || n.devices.find((d) => d.id !== source?.id && d.ports.some((p) => p.ip));
    if (!source || !target) return;
    const destination = target.ports.find((p) => p.ip)?.ip || '';
    const before = JSON.stringify(n);
    const j = networkJourney(n, source.id, destination);
    expect(j.result).toEqual(ping(n, source.id, destination, false));
    expect(JSON.stringify(n)).toBe(before);
    expect(j.stages.some((s) => s.title === 'Verify the reply')).toBe(j.result.ok);
  },
);
it('a broken cable blocks delivery and never produces a successful decapsulation ending', () => {
  const n = makeScenario('L01');
  const j = networkJourney(n, 'PC-01', '192.168.1.20');
  expect(j.result.ok).toBe(false);
  expect(j.stages.at(-1)?.title).toBe('Communication stopped');
  expect(j.stages.some((s) => s.title === 'Verify the reply')).toBe(false);
});
it('routed paths explain frame replacement and do not invent TCP headers', () => {
  const n = makeScenario('L03', true);
  const j = networkJourney(n, 'PC-01', '172.16.20.20');
  expect(j.result.ok).toBe(true);
  expect(j.stages.some((s) => s.title === 'Route at R1')).toBe(true);
  expect(j.stages[1].headers).toContain('IP protocol: ICMP; no TCP/UDP ports');
});

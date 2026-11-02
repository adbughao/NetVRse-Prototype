import { it, expect } from 'vitest';
import { taskHint } from '../../src/engine/taskHints';
import { makeScenario } from '../../src/engine/scenarios';
import { checks } from '../../src/engine/gameplay';
import { teachingHint } from '../../src/engine/taskHints';
import { l01Dialogue } from '../../src/engine/l01Dialogue';
it('falls back from completed tasks and targets the unfinished communication objective', () => {
  const n = makeScenario('L01', true);
  const hint = taskHint('L01', n, [], '', 3, 'cable');
  expect(hint.id).toBe('test');
  expect(hint.text).toContain('ping 192.168.1.20');
  expect(hint.text).toContain('DHCP is not required');
});
it('provides increasing assistance for a selected unfinished task', () => {
  const n = makeScenario('L01');
  const hints = [1, 2, 3].map((r) => taskHint('L01', n, [], '', r, 'config'));
  expect(hints.every((h) => h.id === 'config')).toBe(true);
  expect(new Set(hints.map((h) => h.text)).size).toBe(3);
  expect(hints[2].text).toContain('hostname SW-LAB');
});
it('physical links remain valid independently of addressing, and DHCP events cannot complete delivery', () => {
  const n = makeScenario('L01', true);
  n.devices.find((d) => d.id === 'PC-02')!.ports[0].ip = '';
  const rows = checks('L01', n, ['dhcp'], '');
  expect(rows.find((c) => c.id === 'cable')!.pass).toBe(true);
  expect(rows.find((c) => c.id === 'test')!.pass).toBe(false);
});
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s gives distinct actionable tiers for every unfinished objective without changing the network',
  (level) => {
    const n = makeScenario(level),
      before = JSON.stringify(n);
    for (const task of checks(level, n, [], '').filter((c) => !c.pass)) {
      const tiers = [1, 2, 3].map((r) => taskHint(level, n, [], '', r, task.id));
      expect(tiers.every((h) => h.id === task.id)).toBe(true);
      expect(new Set(tiers.map((h) => h.text)).size).toBe(3);
      for (const h of tiers) {
        expect(h.text).toMatch(/Click|Open|Use WASD/);
        expect(h.text).not.toContain('undefined');
        expect(h.text).not.toContain('Focus on');
      }
    }
    expect(JSON.stringify(n)).toBe(before);
  },
);
it('L01 selected identity help does not disclose cable, save or message objectives', () => {
  const n = makeScenario('L01');
  for (const r of [1, 2, 3]) {
    const h = taskHint('L01', n, [], '', r, 'config').text;
    expect(h).toContain('SW-01');
    expect(h).not.toContain('PC-01');
    expect(h).not.toContain('ping ');
    expect(h).not.toContain('copy running-config');
  }
  expect(taskHint('L01', n, [], '', 3, 'saved').text).not.toContain('hostname SW-LAB');
});
it('direct delivery help repairs a manually changed address using the actual scenario answer', () => {
  const n = makeScenario('L01', true);
  n.devices.find((d) => d.id === 'PC-02')!.ports[0].ip = '10.99.99.99';
  const h = taskHint('L01', n, [], '', 3, 'test').text;
  expect(h).toContain('IPv4 192.168.1.20');
  expect(h).toContain('Apply interface settings');
  expect(h).not.toContain('hostname SW-LAB');
});
it('current cable teaching step has three click instructions rather than a Light paragraph of theory', () => {
  const line = l01Dialogue().find((l) => l.action.includes('Click Take selected cable'))!;
  for (const r of [1, 2, 3]) expect(teachingHint(line, r).text).toContain('Click Take selected cable');
  expect(teachingHint(line, 3).text).toContain(line.action);
});
it('medium cable help names both sockets, and DNS-only help does not demand a web-service result', () => {
  const cable = taskHint('L01', makeScenario('L01'), [], '', 2, 'cable').text;
  expect(cable).toContain('PC-01 → ports → Attach ETH0');
  expect(cable).toContain('SW-01 → ports → Attach ETH1');
  const dns = taskHint('L11', makeScenario('L11'), [], '', 3, 'dns').text;
  expect(dns).toContain('nslookup archive.netvrse.test');
  expect(dns).toContain('192.168.30.10');
  expect(dns).not.toContain('HTTP 200');
});

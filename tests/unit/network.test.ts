import { describe, it, expect } from 'vitest';
import { makeScenario } from '../../src/engine/scenarios';
import {
  ping,
  attach,
  linkUp,
  getDevice,
  requestLease,
  resolve,
  prefix,
  validHost,
  score,
  clone,
  l2,
  validAllocations,
} from '../../src/engine/network';
import { execute, freshConsole } from '../../src/engine/cli';
import { checks } from '../../src/engine/gameplay';
describe('physical connections', () => {
  it('blocks a disconnected link and restores only with a valid snap', () => {
    const n = makeScenario('L01', true);
    n.cables[0].b = null;
    expect(ping(n, 'PC-01', '192.168.1.20').ok).toBe(false);
    expect(attach(n, n.cables[0].id, 'b', { device: 'SW-01', port: 'ETH1' })).toBeNull();
    expect(linkUp(n, n.cables[0])).toBe(true);
    expect(ping(n, 'PC-01', '192.168.1.20').ok).toBe(true);
  });
  it('rejects occupied sockets and self connections', () => {
    const n = makeScenario('L01', true);
    n.cables.push({ id: 'extra', a: null, b: null });
    expect(attach(n, 'extra', 'a', { device: 'SW-01', port: 'ETH1' })).toContain('occupied');
    expect(attach(n, 'extra', 'a', { device: 'SW-01', port: 'ETH3' })).toBeNull();
    expect(attach(n, 'extra', 'b', { device: 'SW-01', port: 'ETH4' })).toContain('different devices');
  });
  it('administrative shutdown blocks traffic even with a cable attached', () => {
    const n = makeScenario('L01', true);
    getDevice(n, 'PC-02').ports[0].enabled = false;
    expect(ping(n, 'PC-01', '192.168.1.20').ok).toBe(false);
  });
});
describe('addressing and forwarding', () => {
  it('rejects invalid masks and host addresses', () => {
    expect(prefix('255.0.255.0')).toBe(-1);
    expect(validHost('192.168.1.255', '255.255.255.0')).toBe(false);
    expect(validHost('999.0.0.1', '255.255.255.0')).toBe(false);
  });
  it('routes through the default gateway and detects a wrong mask', () => {
    const n = makeScenario('L03', true);
    expect(ping(n, 'PC-01', '172.16.20.20').ok).toBe(true);
    getDevice(n, 'PC-01').ports[0].mask = '255.255.0.0';
    expect(ping(n, 'PC-01', '172.16.20.20').ok).toBe(false);
  });
  it('requires an on-link gateway', () => {
    const n = makeScenario('L03', true);
    getDevice(n, 'PC-01').gateway = '172.16.99.1';
    expect(ping(n, 'PC-01', '172.16.20.20').ok).toBe(false);
  });
  it('requires a return route', () => {
    const n = makeScenario('L10', true);
    expect(ping(n, 'A-01', '172.16.30.20').ok).toBe(true);
    getDevice(n, 'R3').routes = [];
    expect(ping(n, 'A-01', '172.16.30.20').message).toContain('Return path');
  });
  it('isolates access VLANs', () => {
    const n = makeScenario('L01', true);
    getDevice(n, 'SW-01').ports[1].vlan = 20;
    expect(ping(n, 'PC-01', '192.168.1.20').ok).toBe(false);
  });
  it('blocks a missing allowed VLAN and passes when corrected', () => {
    const n = makeScenario('L07');
    expect(ping(n, 'PC-HR', '192.168.20.20').ok).toBe(false);
    getDevice(n, 'SW-HR').ports[4].allowed.push(20);
    expect(ping(n, 'PC-HR', '192.168.20.20').ok).toBe(true);
  });
  it('learns source MAC on ingress ports and ARPs only the gateway', () => {
    const n = makeScenario('L03', true);
    ping(n, 'PC-01', '172.16.20.20');
    expect(Object.keys(getDevice(n, 'SW-A').macTable).length).toBeGreaterThan(0);
    expect(getDevice(n, 'PC-01').arp['172.16.10.1']).toBeTruthy();
    expect(getDevice(n, 'PC-01').arp['172.16.20.20']).toBeUndefined();
  });
  it('supports manual IPv6 local ping and fails on a wrong prefix', () => {
    const n = makeScenario('L04', true);
    expect(ping(n, 'PC-01', '2001:db8:80:1::1').ok).toBe(true);
    getDevice(n, 'PC-01').ports[0].ipv6 = '2001:db8:80:2::20';
    expect(ping(n, 'PC-01', '2001:db8:80:1::1').ok).toBe(false);
  });
});
describe('services', () => {
  it('validates minimal aligned VLSM without overlap', () => {
    const n = makeScenario('L04', true);
    expect(validAllocations(n)).toBe(true);
    n.allocations![1].network = '192.168.80.0';
    expect(validAllocations(n)).toBe(false);
    n.allocations![1].network = '192.168.80.64';
    n.allocations![2].mask = '255.255.255.248';
    expect(validAllocations(n)).toBe(false);
  });
  it('requires matching SSID and key for wireless reachability', () => {
    const n = makeScenario('L09', true);
    expect(ping(n, 'LAPTOP-01', '192.168.9.1').ok).toBe(true);
    n.wireless![0].password = 'wrong-key';
    expect(ping(n, 'LAPTOP-01', '192.168.9.1').ok).toBe(false);
  });
  it('routes IPv6 across campus and requires the return route', () => {
    const n = makeScenario('L11', true);
    expect(ping(n, 'A-01', '2001:db8:80:3::20').ok).toBe(true);
    getDevice(n, 'R3').routes6 = [];
    expect(ping(n, 'A-01', '2001:db8:80:3::20').message).toContain('Return path');
  });
  it('allocates unique leases excluding reserved addresses', () => {
    const n = makeScenario('L08', true);
    expect(requestLease(n, 'PC-01').ok).toBe(true);
    expect(getDevice(n, 'PC-01').ports[0].ip).toBe('192.168.20.21');
    const b = clone(getDevice(n, 'PC-01'));
    b.id = 'PC-02';
    b.mac = '02:00:00:00:11:22';
    b.ports[0].ip = '';
    n.devices.push(b);
    n.cables.push({ id: 'second', a: { device: b.id, port: 'ETH0' }, b: { device: 'SW-A', port: 'FA0/2' } });
    expect(requestLease(n, b.id).ok).toBe(true);
    expect(b.ports[0].ip).toBe('192.168.20.22');
  });
  it('requires a reachable relay for a remote pool', () => {
    const n = makeScenario('L12', true);
    getDevice(n, 'B-01').ports[0].ip = '';
    getDevice(n, 'R2').ports.find((p) => p.id === 'G0/0.10')!.helper = '';
    expect(requestLease(n, 'B-01').ok).toBe(false);
    getDevice(n, 'R2').ports.find((p) => p.id === 'G0/0.10')!.helper = '10.0.12.1';
    expect(requestLease(n, 'B-01').ok).toBe(true);
    expect(ping(n, 'B-01', '192.168.30.10').ok).toBe(true);
  });
  it('distinguishes missing and wrong DNS records from a correct answer', () => {
    const n = makeScenario('L05', true),
      server = getDevice(n, 'S-C');
    delete server.records['archive.netvrse.test'];
    expect(resolve(n, 'PC-01', 'archive.netvrse.test').ok).toBe(false);
    server.records['archive.netvrse.test'] = '192.168.50.99';
    expect(resolve(n, 'PC-01', 'archive.netvrse.test').address).toBe('192.168.50.99');
    expect(ping(n, 'PC-01', '192.168.50.99').ok).toBe(false);
    server.records['archive.netvrse.test'] = '192.168.50.10';
    expect(resolve(n, 'PC-01', 'archive.netvrse.test').address).toBe('192.168.50.10');
  });
});
describe('CLI and progression', () => {
  it.each(['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12'])(
    'configured %s fixture can satisfy every practical validator',
    (level) => {
      const n = makeScenario(level, true);
      const pcs = n.devices.filter((d) => d.kind === 'pc');
      for (const a of pcs) for (const b of pcs) if (a !== b && b.ports[0].ip) ping(n, a.id, b.ports[0].ip);
      if (level === 'L08') requestLease(n, 'PC-01');
      if (level === 'L11' || level === 'L12') requestLease(n, 'B-01');
      const rows = checks(
        level,
        n,
        ['network-test', 'web'],
        'Symptom: service failure\nHypothesis: faulty state\nTest: diagnostic run\nChange: repaired settings\nVerification: connectivity restored',
      );
      expect(rows.filter((c) => !c.pass)).toEqual([]);
    },
  );
  it('rejects commands in the wrong mode and saves actual configuration', () => {
    const n = makeScenario('L01'),
      c = freshConsole();
    expect(execute(n, 'SW-01', c, 'hostname SW-LAB').text).toContain('wrong mode');
    execute(n, 'SW-01', c, 'enable');
    execute(n, 'SW-01', c, 'configure terminal');
    execute(n, 'SW-01', c, 'hostname SW-LAB');
    execute(n, 'SW-01', c, 'enable secret student-choice');
    execute(n, 'SW-01', c, 'end');
    execute(n, 'SW-01', c, 'copy running-config startup-config');
    expect(getDevice(n, 'SW-01').hostname).toBe('SW-LAB');
    expect(getDevice(n, 'SW-01').saved).toBe(true);
  });
  it('does not complete L01 without a physical network and verified message', () => {
    const n = makeScenario('L01');
    expect(checks('L01', n, [], '').every((c) => c.pass)).toBe(false);
    const solved = makeScenario('L01', true);
    expect(checks('L01', solved, [], '').every((c) => c.pass)).toBe(false);
    expect(checks('L01', solved, ['network-test'], '').every((c) => c.pass)).toBe(true);
  });
  it('uses GDD star rules, not timing thresholds', () => {
    expect(score(false, [], 0).stars).toBe(0);
    expect(score(true, [], 0).stars).toBe(3);
    expect(score(true, [1, 2], 0)).toEqual({ stars: 2, points: 85 });
    expect(score(true, [1, 2, 3], 0)).toEqual({ stars: 1, points: 70 });
  });
  it('all six campus faults must be repaired', () => {
    const n = makeScenario('L12');
    expect(
      checks(
        'L12',
        n,
        ['network-test', 'web'],
        'Symptom: issue\nHypothesis: route\nTest: ping fails\nChange: repair\nVerification: good',
      ).every((c) => c.pass),
    ).toBe(false);
    const good = makeScenario('L12', true);
    requestLease(good, 'B-01');
    expect(
      checks(
        'L12',
        good,
        ['network-test', 'web'],
        'Symptom: disconnected\nHypothesis: link missing\nTest: ping failed\nChange: cable repaired\nVerification: ping passes',
      ).every((c) => c.pass),
    ).toBe(true);
  });
});

import { device, port, clone, type Network, type Device, type Port } from './network';
function address(d: Device, p: string, ip: string, mask = '255.255.255.0') {
  Object.assign(
    d.ports.find((q) => q.id === p)!,
    { ip, mask },
  );
  return d;
}
function host(
  id: string,
  ip: string,
  gateway: string,
  pos: [number, number, number],
  kind: 'pc' | 'server' = 'pc',
) {
  const d = device(id, kind, ['ETH0'], pos);
  address(d, 'ETH0', ip);
  d.gateway = gateway;
  return d;
}
function sw(id: string, pos: [number, number, number], simple = false) {
  return device(
    id,
    'switch',
    simple
      ? ['ETH1', 'ETH2', 'ETH3', 'ETH4', 'ETH5', 'ETH6', 'ETH7', 'ETH8']
      : ['FA0/1', 'FA0/2', 'FA0/3', 'FA0/4', 'G0/1', 'G0/2'],
    pos,
  );
}
function router(id: string, pos: [number, number, number]) {
  return device(id, 'router', ['G0/0', 'G0/1', 'G0/2'], pos);
}
function sub(d: Device, id: string, vlan: number, ip: string) {
  const p = { ...port(id), parent: 'G0/0', vlan, ip };
  d.ports.push(p);
  return p;
}
export function makeScenario(level: string, solved = false): Network {
  const n: Network = { devices: [], cables: [], revision: 0 };
  const add = (...ds: Device[]) => {
    n.devices.push(...ds);
  };
  const link = (a: string, pa: string, b: string, pb: string) =>
    n.cables.push({
      id: `CAB-${String(n.cables.length + 1).padStart(2, '0')}`,
      a: { device: a, port: pa },
      b: { device: b, port: pb },
    });
  if (['L00', 'L01', 'L02', 'FREE'].includes(level)) {
    const subnet = level === 'L02' ? '192.168.40' : '192.168.1';
    const a = host('PC-01', `${subnet}.10`, '', [-3, 0, 1]),
      b = host('PC-02', `${subnet}.20`, '', [3, 0, 1]),
      s = sw('SW-01', [0, 0, -1], true);
    add(a, s);
    if (level !== 'L00') add(b);
    if (level === 'L02') {
      a.ports[0].mask = b.ports[0].mask = '255.255.255.192';
      if (!solved) a.ports[0].mask = '255.255.255.0';
    }
    link('PC-01', 'ETH0', 'SW-01', 'ETH1');
    if (level !== 'L00') link('PC-02', 'ETH0', 'SW-01', 'ETH2');
    if (!solved) {
      if (level === 'L00' || level === 'L01') n.cables = [];
      else if (level === 'L02') n.cables[0].b = null;
    }
    if (solved) {
      s.hostname = 'SW-LAB';
      s.secret = 'demo-protected';
      s.saved = true;
    }
    return n;
  }
  if (['L03', 'L04'].includes(level)) {
    const pfx = level === 'L03' ? '172.16' : '192.168';
    const a = host('PC-01', `${pfx}.10.10`, `${pfx}.10.1`, [-5, 0, 2]),
      b = host('PC-02', `${pfx}.20.20`, `${pfx}.20.1`, [5, 0, 2]),
      sa = sw('SW-A', [-3, 0, -1]),
      sb = sw('SW-B', [3, 0, -1]),
      r = router('R1', [0, 0, -3]);
    address(r, 'G0/0', `${pfx}.10.1`);
    address(r, 'G0/1', `${pfx}.20.1`);
    add(a, sa, r, sb, b);
    link(a.id, 'ETH0', sa.id, 'FA0/1');
    link(sa.id, 'G0/1', r.id, 'G0/0');
    link(r.id, 'G0/1', sb.id, 'G0/1');
    link(sb.id, 'FA0/1', b.id, 'ETH0');
    if (level === 'L04') {
      a.ports[0].ipv6 = '2001:db8:80:1::20';
      r.ports[0].ipv6 = '2001:db8:80:1::1';
      if (!solved) a.ports[0].ipv6 = '';
      n.allocations = [
        {
          name: 'HR',
          hosts: 45,
          network: solved ? '192.168.80.0' : '',
          mask: solved ? '255.255.255.192' : '',
        },
        {
          name: 'Sales',
          hosts: 18,
          network: solved ? '192.168.80.64' : '',
          mask: solved ? '255.255.255.224' : '',
        },
        {
          name: 'Reception',
          hosts: 9,
          network: solved ? '192.168.80.96' : '',
          mask: solved ? '255.255.255.240' : '',
        },
      ];
    }
    if (!solved) {
      a.gateway = '';
      r.ports[1].enabled = false;
    }
    return n;
  }
  if (['L05', 'L06'].includes(level)) {
    const pfx = level === 'L05' ? '192.168.50' : '10.50.10';
    const a = host('PC-01', `${pfx}.11`, `${pfx}.1`, [-4, 0, 1]),
      b = host('PC-02', `${pfx}.12`, `${pfx}.1`, [-1, 0, 3]),
      s = sw('SW-01', [0, 0, -1]),
      r = router('R1', [-3, 0, -3]),
      server = host('S-C', `${pfx}.${level === 'L05' ? 10 : 20}`, `${pfx}.1`, [4, 0, 0], 'server');
    address(r, 'G0/0', `${pfx}.1`);
    server.http = solved;
    server.records['archive.netvrse.test'] = server.ports[0].ip;
    a.dns = b.dns = server.ports[0].ip;
    add(a, b, s, r, server);
    for (const [i, d] of [a, b, server].entries()) link(d.id, 'ETH0', s.id, `FA0/${i + 1}`);
    link(s.id, 'G0/1', r.id, 'G0/0');
    r.ssh = solved;
    r.secret = solved ? 'demo-protected' : '';
    r.saved = solved;
    if (level === 'L06' && !solved) n.cables = [];
    return n;
  }
  if (level === 'L07') {
    const a = host('PC-HR', '192.168.10.10', '192.168.10.1', [-3, 0, 1]),
      b = host('PC-SALES', '192.168.20.20', '192.168.20.1', [3, 0, 1]),
      s = sw('SW-HR', [0, 0, -1]),
      r = router('R1', [0, 0, -4]);
    s.ports[0].vlan = 10;
    s.ports[1].vlan = 20;
    Object.assign(s.ports[4], {
      mode: 'trunk',
      allowed: solved ? [10, 20, 99, 999] : [10, 99, 999],
      native: 999,
    });
    sub(r, 'G0/0.10', 10, '192.168.10.1');
    sub(r, 'G0/0.20', 20, '192.168.20.1');
    sub(r, 'G0/0.99', 99, '192.168.99.1');
    s.ports.push({ ...port('VLAN99'), ip: '192.168.99.2', vlan: 99, parent: 'G0/1' });
    s.gateway = '192.168.99.1';
    add(a, s, b, r);
    link(a.id, 'ETH0', s.id, 'FA0/1');
    link(b.id, 'ETH0', s.id, 'FA0/2');
    link(s.id, 'G0/1', r.id, 'G0/0');
    return n;
  }
  if (level === 'L08') {
    const a = host('PC-01', '', '', [-3, 0, 2]),
      s = sw('SW-A', [-2, 0, -1]),
      b = sw('SW-B', [2, 0, -1]),
      r = router('R1', [3, 0, -3]);
    address(r, 'G0/0', '192.168.20.1');
    r.pool = {
      network: '192.168.20.0',
      mask: '255.255.255.0',
      gateway: '192.168.20.1',
      dns: '192.168.20.10',
      excluded: Array.from({ length: 20 }, (_, i) => `192.168.20.${i + 1}`),
      leases: {},
    };
    add(a, s, b, r);
    link(a.id, 'ETH0', s.id, 'FA0/1');
    link(s.id, 'G0/1', b.id, 'G0/1');
    link(s.id, 'G0/2', b.id, 'G0/2');
    link(b.id, 'FA0/1', r.id, 'G0/0');
    for (const d of [s, b])
      for (const p of d.ports.slice(4)) Object.assign(p, { mode: 'trunk', allowed: [1], channel: 1 });
    if (!solved) {
      b.ports[5].channel = 0;
      r.pool.gateway = '192.168.20.254';
    }
    return n;
  }
  if (level === 'L09') {
    const a = host('PC-01', '192.168.9.10', '192.168.9.1', [-3, 0, 1]),
      s = sw('SW-SEC', [0, 0, -1]),
      r = router('WLAN-R1', [3, 0, -2]),
      wireless = host('LAPTOP-01', '192.168.9.20', '192.168.9.1', [4, 0, 2]);
    a.mac = '02:00:00:00:09:01';
    address(r, 'G0/0', '192.168.9.1');
    s.ports[2].secure = solved ? a.mac : '02:00:00:00:00:ff';
    r.ssid = solved ? 'NETVRSE-STAFF' : '';
    r.password = solved ? 'netvrse-demo' : '';
    add(a, s, r, wireless);
    link(a.id, 'ETH0', s.id, 'FA0/3');
    link(s.id, 'G0/1', r.id, 'G0/0');
    n.wireless = solved ? [{ client: wireless.id, router: r.id, ssid: r.ssid, password: r.password }] : [];
    return n;
  }
  // Shared authored three-building campus. L10 uses its distinct scored addressing.
  const ten = level === 'L10',
    pfx = ten ? '172.16' : '192.168',
    inter1 = ten ? '172.16.12' : '10.0.12',
    inter2 = ten ? '172.16.23' : '10.0.23';
  const a = host('A-01', `${pfx}.10.10`, `${pfx}.10.1`, [-7, 0, 2]),
    a2 = host('A-02', `${pfx}.10.20`, `${pfx}.10.1`, [-5, 0, 4]),
    b = host('B-01', `${pfx}.20.21`, `${pfx}.20.1`, [0, 0, 3]),
    b2 = host('B-02', `${pfx}.21.20`, `${pfx}.21.1`, [2, 0, 4]),
    c = host('C-01', `${pfx}.30.20`, `${pfx}.30.1`, [7, 0, 2]),
    server = host('S-C', `${pfx}.30.10`, `${pfx}.30.1`, [9, 0, 0], 'server');
  const sa = sw('SW-A', [-6, 0, -1]),
    sb = sw('SW-B', [0, 0, 0]),
    sc = sw('SW-C', [6, 0, -1]),
    r1 = router('R1', [-5, 0, -4]),
    r2 = router('R2', [0, 0, -4]),
    r3 = router('R3', [5, 0, -4]);
  address(r1, 'G0/0', `${pfx}.10.1`);
  address(r1, 'G0/1', `${inter1}.1`, '255.255.255.252');
  address(r2, 'G0/1', `${inter1}.2`, '255.255.255.252');
  address(r2, 'G0/2', `${inter2}.1`, '255.255.255.252');
  address(r3, 'G0/1', `${inter2}.2`, '255.255.255.252');
  address(r3, 'G0/0', `${pfx}.30.1`);
  sub(r2, 'G0/0.10', 10, `${pfx}.20.1`).helper = `${inter1}.1`;
  sub(r2, 'G0/0.20', 20, `${pfx}.21.1`);
  sb.ports[0].vlan = 10;
  sb.ports[1].vlan = 20;
  Object.assign(sb.ports[4], { mode: 'trunk', allowed: [10, 20] });
  for (const net of [20, 21, 30])
    r1.routes.push({ network: `${pfx}.${net}.0`, mask: '255.255.255.0', via: `${inter1}.2` });
  r2.routes.push(
    { network: `${pfx}.10.0`, mask: '255.255.255.0', via: `${inter1}.1` },
    { network: `${pfx}.30.0`, mask: '255.255.255.0', via: `${inter2}.2` },
  );
  for (const net of [10, 20, 21])
    r3.routes.push({ network: `${pfx}.${net}.0`, mask: '255.255.255.0', via: `${inter2}.1` });
  r1.pool = {
    network: `${pfx}.20.0`,
    mask: '255.255.255.0',
    gateway: `${pfx}.20.1`,
    dns: server.ports[0].ip,
    excluded: Array.from({ length: 20 }, (_, i) => `${pfx}.20.${i + 1}`),
    leases: {},
  };
  server.http = true;
  server.records['archive.netvrse.test'] = server.ports[0].ip;
  for (const d of [a, a2, b, b2, c]) d.dns = server.ports[0].ip;
  add(a, a2, sa, r1, b, b2, sb, r2, c, server, sc, r3);
  link(a.id, 'ETH0', sa.id, 'FA0/1');
  link(a2.id, 'ETH0', sa.id, 'FA0/2');
  link(sa.id, 'G0/1', r1.id, 'G0/0');
  link(r1.id, 'G0/1', r2.id, 'G0/1');
  link(b.id, 'ETH0', sb.id, 'FA0/1');
  link(b2.id, 'ETH0', sb.id, 'FA0/2');
  link(sb.id, 'G0/1', r2.id, 'G0/0');
  link(r2.id, 'G0/2', r3.id, 'G0/1');
  link(r3.id, 'G0/0', sc.id, 'G0/1');
  link(c.id, 'ETH0', sc.id, 'FA0/1');
  link(server.id, 'ETH0', sc.id, 'FA0/2');
  for (const [i, r] of [r1, r2, r3].entries()) {
    r.saved = solved;
    r.ports[0].ipv6 = `2001:db8:80:${i + 1}::1`;
  }
  a.ports[0].ipv6 = '2001:db8:80:1::20';
  c.ports[0].ipv6 = '2001:db8:80:3::20';
  r1.ports[1].ipv6 = '2001:db8:80:12::1';
  r2.ports[1].ipv6 = '2001:db8:80:12::2';
  r2.ports[2].ipv6 = '2001:db8:80:23::1';
  r3.ports[1].ipv6 = '2001:db8:80:23::2';
  r1.routes6 = [{ network: '2001:db8:80:3::', mask: '64', via: '2001:db8:80:12::2' }];
  r2.routes6 = [
    { network: '2001:db8:80:1::', mask: '64', via: '2001:db8:80:12::1' },
    { network: '2001:db8:80:3::', mask: '64', via: '2001:db8:80:23::2' },
  ];
  r3.routes6 = [{ network: '2001:db8:80:1::', mask: '64', via: '2001:db8:80:23::1' }];
  a.routes6 = [{ network: '::', mask: '0', via: '2001:db8:80:1::1' }];
  c.routes6 = [{ network: '::', mask: '0', via: '2001:db8:80:3::1' }];
  if (level === 'L11' && !solved) r3.routes6 = [];
  if (!solved) {
    if (ten) {
      r1.routes = [];
      r2.routes = [];
      r3.routes = [];
    } else {
      b.ports[0].ip = '';
      r2.ports.find((p) => p.id === 'G0/0.10')!.helper = '';
      server.records['archive.netvrse.test'] = '192.168.30.99';
      if (level === 'L12') {
        n.cables[1].b = null;
        c.gateway = '192.168.30.254';
        sb.ports[4].allowed = [10];
        r3.routes = r3.routes.filter((r) => r.network !== `${pfx}.10.0`);
      }
    }
  }
  return clone(n);
}

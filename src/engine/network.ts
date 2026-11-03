export type Kind = 'pc' | 'switch' | 'router' | 'server' | 'ap';
export interface Port {
  id: string;
  enabled: boolean;
  ip: string;
  mask: string;
  ipv6: string;
  prefix6: number;
  mode: 'access' | 'trunk';
  vlan: number;
  allowed: number[];
  native: number;
  parent?: string;
  helper: string;
  channel: number;
  secure: string;
}
export interface Route {
  network: string;
  mask: string;
  via: string;
}
export interface Pool {
  network: string;
  mask: string;
  gateway: string;
  dns: string;
  excluded: string[];
  leases: Record<string, string>;
}
export interface Device {
  rackId?: string;
  rackSlot?: number;
  id: string;
  kind: Kind;
  hostname: string;
  ports: Port[];
  gateway: string;
  dns: string;
  secret: string;
  saved: boolean;
  routes: Route[];
  routes6: Route[];
  records: Record<string, string>;
  http: boolean;
  pool?: Pool;
  mac: string;
  macTable: Record<string, string>;
  arp: Record<string, string>;
  position: [number, number, number];
  ssid: string;
  password: string;
  ssh: boolean;
}
export interface End {
  device: string;
  port: string;
}
export interface Cable {
  type?: 'straight' | 'cross';
  id: string;
  a: End | null;
  b: End | null;
}
export interface Network {
  racks?: { id: string; position: [number, number, number] }[];
  devices: Device[];
  cables: Cable[];
  revision: number;
  allocations?: { name: string; network: string; mask: string; hosts: number }[];
  wireless?: { client: string; router: string; ssid: string; password: string }[];
}
export interface Result {
  ok: boolean;
  message: string;
  path: string[];
}
export interface FrameHop {
  from: string;
  to: string;
  outPort: string;
  inPort: string;
  sourceMAC: string;
  destinationMAC: string;
  vlan: number;
  tag: number | null;
  medium: 'ethernet' | 'wireless';
}
export const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));
export const port = (id: string): Port => ({
  id,
  enabled: true,
  ip: '',
  mask: '255.255.255.0',
  ipv6: '',
  prefix6: 64,
  mode: 'access',
  vlan: 1,
  allowed: [1],
  native: 1,
  helper: '',
  channel: 0,
  secure: '',
});
export function device(
  id: string,
  kind: Kind,
  ports: string[],
  position: [number, number, number] = [0, 0, 0],
): Device {
  return {
    id,
    kind,
    hostname: id,
    ports: ports.map(port),
    gateway: '',
    dns: '',
    secret: '',
    saved: false,
    routes: [],
    routes6: [],
    records: {},
    http: false,
    mac:
      '02:00:' +
      Array.from(id)
        .reduce((v, c) => v + c.charCodeAt(0), 0)
        .toString(16)
        .padStart(8, '0')
        .match(/../g)!
        .join(':'),
    macTable: {},
    arp: {},
    position,
    ssid: '',
    password: '',
    ssh: false,
  };
}
export const getDevice = (n: Network, id: string) => n.devices.find((d) => d.id === id)!;
export const getPort = (n: Network, e: End) => getDevice(n, e.device)?.ports.find((p) => p.id === e.port);
export function ipNumber(ip: string): number | null {
  if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) return null;
  const a = ip.split('.').map(Number);
  return a.some((n) => n > 255) ? null : a.reduce((n, b) => n * 256 + b, 0) >>> 0;
}
export const numberIP = (n: number) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
export function prefix(mask: string): number {
  const m = ipNumber(mask);
  if (m === null) return -1;
  const b = m.toString(2).padStart(32, '0');
  return /^1*0*$/.test(b) ? (b.indexOf('0') < 0 ? 32 : b.indexOf('0')) : -1;
}
export function sameSubnet(a: string, b: string, mask: string) {
  const x = ipNumber(a),
    y = ipNumber(b),
    m = ipNumber(mask);
  return x !== null && y !== null && m !== null && prefix(mask) >= 0 && (x & m) >>> 0 === (y & m) >>> 0;
}
export function validHost(ip: string, mask: string) {
  const n = ipNumber(ip),
    m = ipNumber(mask);
  if (n === null || m === null || prefix(mask) < 0) return false;
  if (prefix(mask) >= 31) return true;
  return (n & ~m) !== 0 && (n & ~m) !== ~m;
}
export function ipv6Number(ip: string): bigint | null {
  if (!/^[0-9a-f:]+$/i.test(ip) || ip.split('::').length > 2) return null;
  const sides = ip.split('::');
  const l = sides[0] ? sides[0].split(':') : [],
    r = sides[1] ? sides[1].split(':') : [];
  const groups =
    sides.length === 2 ? [...l, ...Array(Math.max(0, 8 - l.length - r.length)).fill('0'), ...r] : l;
  if (groups.length !== 8 || groups.some((x) => !/^[0-9a-f]{1,4}$/i.test(x))) return null;
  return groups.reduce((n, x) => (n << 16n) + BigInt(parseInt(x, 16)), 0n);
}
export function same6(a: string, b: string, p: number) {
  const x = ipv6Number(a),
    y = ipv6Number(b);
  return x !== null && y !== null && p >= 0 && p <= 128 && x >> BigInt(128 - p) === y >> BigInt(128 - p);
}
export const sameEnd = (a: End | null, b: End | null) =>
  !!a && !!b && a.device === b.device && a.port === b.port;
export function linkUp(n: Network, c: Cable) {
  if (!c.a || !c.b) return false;
  const a = getPort(n, c.a),
    b = getPort(n, c.b);
  if (!a?.enabled || !b?.enabled) return false;
  if (a.channel || b.channel)
    return (
      a.channel > 0 &&
      a.channel === b.channel &&
      a.mode === b.mode &&
      a.native === b.native &&
      [...a.allowed].sort().join(',') === [...b.allowed].sort().join(',')
    );
  return true;
}
export function attach(n: Network, cableId: string, side: 'a' | 'b', end: End): string | null {
  const p = getPort(n, end),
    c = n.cables.find((c) => c.id === cableId);
  if (!p || p.parent || !c) return 'Choose a physical Ethernet socket.';
  if (
    n.cables.some(
      (x) =>
        ((x.id !== cableId || side !== 'a') && sameEnd(x.a, end)) ||
        ((x.id !== cableId || side !== 'b') && sameEnd(x.b, end)),
    )
  )
    return 'That port is occupied.';
  const other = c[side === 'a' ? 'b' : 'a'];
  if (other?.device === end.device) return 'Connect two different devices.';
  c[side] = end;
  n.revision++;
  return null;
}
// Frames carry a VLAN tag only on trunks. Access and native traffic is untagged on wire.
function wireTag(d: Device, p: Port, vlan: number): number | null | undefined {
  if (d.kind === 'switch') {
    if (p.mode === 'access') return p.vlan === vlan ? null : undefined;
    return p.allowed.includes(vlan) ? (vlan === p.native ? null : vlan) : undefined;
  }
  return vlan === 0 ? null : vlan;
}
function accept(d: Device, p: Port, tag: number | null): number | undefined {
  if (d.kind === 'switch') {
    if (p.mode === 'access') return tag === null ? p.vlan : undefined;
    const v = tag === null ? p.native : tag;
    return p.allowed.includes(v) ? v : undefined;
  }
  return tag === null ? 0 : tag;
}
function physical(n: Network, d: Device, p: Port) {
  return p.parent ? d.ports.find((q) => q.id === p.parent)! : p;
}
function live(n: Network, d: Device, p: Port) {
  const phys = physical(n, d, p);
  return p.enabled && phys?.enabled;
}
export function l2(
  n: Network,
  from: Device,
  fp: Port,
  to: Device,
  tp: Port,
  learn = false,
  observe?: (h: FrameHop) => void,
): string[] | null {
  if (!live(n, from, fp) || !live(n, to, tp)) return null;
  for (const w of n.wireless || []) {
    const ap = getDevice(n, w.router);
    if (!ap || !ap.ssid || ap.ssid !== w.ssid || !ap.password || ap.password !== w.password) continue;
    if ((from.id === w.client && to.id === w.router) || (to.id === w.client && from.id === w.router)) {
      observe?.({
        from: from.id,
        to: to.id,
        outPort: fp.id,
        inPort: tp.id,
        sourceMAC: from.mac,
        destinationMAC: to.mac,
        vlan: 0,
        tag: null,
        medium: 'wireless',
      });
      return [from.id, to.id];
    }
  }
  const source = physical(n, from, fp),
    target = physical(n, to, tp);
  const startV = from.kind === 'switch' ? fp.vlan : fp.parent ? fp.vlan : 0;
  const queue: { d: Device; p: Port; v: number; path: string[]; hops: FrameHop[] }[] = [
    { d: from, p: source, v: startV, path: [from.id], hops: [] },
  ];
  const seen = new Set<string>();
  while (queue.length) {
    const s = queue.shift()!;
    const key = `${s.d.id}/${s.p.id}/${s.v}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const tag = wireTag(s.d, s.p, s.v);
    if (tag === undefined) continue;
    for (const c of n.cables) {
      if (!linkUp(n, c)) continue;
      let e: End | null = null;
      if (sameEnd(c.a, { device: s.d.id, port: s.p.id })) e = c.b;
      else if (sameEnd(c.b, { device: s.d.id, port: s.p.id })) e = c.a;
      if (!e) continue;
      const d = getDevice(n, e.device),
        p = getPort(n, e)!;
      if (p.secure && p.secure.toLowerCase() !== from.mac.toLowerCase()) continue;
      const v = accept(d, p, tag);
      if (v === undefined) continue;
      const path = [...s.path, d.id];
      const hops = [
        ...s.hops,
        {
          from: s.d.id,
          to: d.id,
          outPort: s.p.id,
          inPort: p.id,
          sourceMAC: from.mac,
          destinationMAC: to.mac,
          vlan: s.v,
          tag,
          medium: 'ethernet' as const,
        },
      ];
      if (d.id === to.id && p.id === target.id && (to.kind === 'switch' || v === (tp.parent ? tp.vlan : 0))) {
        hops.forEach((h) => observe?.(h));
        return path;
      }
      if (d.kind === 'switch') {
        if (learn) d.macTable[`${v}/${from.mac}`] = p.id;
        for (const out of d.ports.filter((q) => q.id !== p.id && q.enabled && !q.parent))
          queue.push({ d, p: out, v, path, hops });
      }
    }
  }
  return null;
}
function findIP(n: Network, ip: string, v6 = false) {
  for (const d of n.devices) {
    const p = d.ports.find((p) => (v6 ? p.ipv6 && ipv6Number(p.ipv6) === ipv6Number(ip) : p.ip === ip));
    if (p) return { d, p };
  }
  return null;
}
function oneWay(
  n: Network,
  from: Device,
  dest: string,
  v6: boolean,
  learn: boolean,
  observe?: (h: FrameHop) => void,
): Result {
  const target = findIP(n, dest, v6);
  if (!target)
    return { ok: false, message: 'Destination address is not assigned to a device.', path: [from.id] };
  let current = from;
  const path = [from.id],
    visited = new Set<string>();
  for (let ttl = 0; ttl < 24; ttl++) {
    if (current.id === target.d.id) return { ok: true, message: 'Delivered', path };
    if (visited.has(current.id)) return { ok: false, message: 'Routing loop detected.', path };
    visited.add(current.id);
    const directly = current.ports.find(
      (p) =>
        live(n, current, p) &&
        (v6 ? p.ipv6 && same6(p.ipv6, dest, p.prefix6) : p.ip && sameSubnet(p.ip, dest, p.mask)),
    );
    let next = dest,
      out = directly;
    if (!out) {
      if (current.kind === 'router' || v6) {
        const routes = (v6 ? current.routes6 : current.routes)
          .filter((r) => (v6 ? same6(dest, r.network, Number(r.mask)) : sameSubnet(dest, r.network, r.mask)))
          .sort((a, b) => (v6 ? Number(b.mask) - Number(a.mask) : prefix(b.mask) - prefix(a.mask)));
        if (!routes.length) return { ok: false, message: `${current.id}: no route to ${dest}.`, path };
        next = routes[0].via;
      } else next = current.gateway;
      out = current.ports.find(
        (p) =>
          live(n, current, p) &&
          (v6 ? p.ipv6 && same6(p.ipv6, next, p.prefix6) : p.ip && sameSubnet(p.ip, next, p.mask)),
      );
    }
    if (!out)
      return {
        ok: false,
        message: `${current.id}: gateway or next hop is not on an enabled local subnet.`,
        path,
      };
    const hop = findIP(n, next, v6);
    if (!hop)
      return { ok: false, message: `${current.id}: next hop ${next || '(unset)'} does not exist.`, path };
    const frame = l2(n, current, out, hop.d, hop.p, learn, observe);
    if (!frame)
      return {
        ok: false,
        message: `${current.id}: physical link, VLAN, security or interface blocks the next hop.`,
        path,
      };
    if (learn && !v6) current.arp[next] = hop.d.mac;
    path.push(...frame.slice(1));
    if (hop.d.id !== target.d.id && hop.d.kind !== 'router')
      return { ok: false, message: 'Next hop is not a router.', path };
    current = hop.d;
  }
  return { ok: false, message: 'TTL expired.', path };
}
// Uses the same forwarding decisions as ping, collecting the selected physical
// request AND return paths. Inspection runs on a clone and never earns progress.
export function traceEcho(network: Network, source: string, destination: string) {
  const n = clone(network),
    requestHops: FrameHop[] = [],
    replyHops: FrameHop[] = [];
  const validation = ping(n, source, destination, false),
    src = getDevice(n, source);
  const v6 = destination.includes(':');
  if (!src || (v6 ? ipv6Number(destination) === null : ipNumber(destination) === null))
    return {
      request: validation,
      requestHops,
      replyHops,
      sourceAddress: '',
      target: '',
      reply: undefined as Result | undefined,
    };
  const request = oneWay(n, src, destination, v6, false, (h) => requestHops.push(h));
  const target = findIP(n, destination, v6);
  const p = src.ports.find((p) => live(n, src, p) && (v6 ? p.ipv6 : p.ip));
  const sourceAddress = p ? (v6 ? p.ipv6 : p.ip) : '';
  const reply =
    request.ok && target && sourceAddress
      ? oneWay(n, target.d, sourceAddress, v6, false, (h) => replyHops.push(h))
      : undefined;
  return { request, reply, requestHops, replyHops, sourceAddress, target: target?.d.id || '' };
}
export function ping(n: Network, source: string, destination: string, learn = true): Result {
  const src = getDevice(n, source);
  if (!src) return { ok: false, message: 'Select a source device.', path: [] };
  const v6 = destination.includes(':');
  if (v6 ? ipv6Number(destination) === null : ipNumber(destination) === null)
    return { ok: false, message: 'Enter a valid destination IP address.', path: [] };
  const outgoing = oneWay(n, src, destination, v6, learn);
  if (!outgoing.ok) return outgoing;
  const target = findIP(n, destination, v6)!;
  const sourcePort = src.ports.find((p) => live(n, src, p) && (v6 ? p.ipv6 : p.ip));
  if (!sourcePort) return { ok: false, message: 'Source has no address.', path: [] };
  const reply = oneWay(n, target.d, v6 ? sourcePort.ipv6 : sourcePort.ip, v6, learn);
  return reply.ok
    ? {
        ok: true,
        message: `Reply from ${destination}: ${outgoing.path.length - 1} simulated hops; request and return paths verified.`,
        path: outgoing.path,
      }
    : { ok: false, message: `Return path failed: ${reply.message}`, path: outgoing.path };
}
export function resolve(
  n: Network,
  client: string,
  name: string,
  learn = true,
): Result & { address?: string } {
  const d = getDevice(n, client);
  const server = findIP(n, d.dns);
  if (!server)
    return { ok: false, message: 'DNS server address is not configured or does not exist.', path: [] };
  const r = ping(n, client, d.dns, learn);
  if (!r.ok) return r;
  const address = server.d.records[name.toLowerCase()];
  return address
    ? { ok: true, message: `${name} resolves to ${address}`, path: r.path, address }
    : { ok: false, message: `NXDOMAIN: ${name}`, path: r.path };
}
export function requestLease(n: Network, clientId: string): Result {
  const client = getDevice(n, clientId),
    cp = client?.ports[0];
  if (!cp) return { ok: false, message: 'Client not found.', path: [] };
  for (const server of n.devices.filter((d) => d.pool)) {
    const pool = server.pool!;
    let reachable = server.ports.some(
      (p) => sameSubnet(p.ip, pool.network, pool.mask) && !!l2(n, client, cp, server, p),
    );
    if (!reachable) {
      for (const relay of n.devices.filter((d) => d.kind === 'router'))
        for (const rp of relay.ports) {
          if (!rp.helper || !sameSubnet(rp.ip, pool.network, pool.mask) || !l2(n, client, cp, relay, rp))
            continue;
          const helper = findIP(n, rp.helper);
          if (helper?.d.id === server.id && ping(n, relay.id, rp.helper, false).ok) reachable = true;
        }
    }
    if (!reachable) continue;
    const base = ipNumber(pool.network),
      mask = ipNumber(pool.mask);
    if (base === null || mask === null || prefix(pool.mask) < 16 || prefix(pool.mask) > 30)
      return { ok: false, message: 'Pool must be a valid /16–/30 subnet in this prototype.', path: [] };
    const start = (base & mask) >>> 0,
      end = start + (~mask >>> 0);
    let lease = pool.leases[client.mac];
    if (lease && (!sameSubnet(lease, pool.network, pool.mask) || pool.excluded.includes(lease)))
      delete pool.leases[client.mac];
    lease = pool.leases[client.mac];
    if (!lease)
      for (let num = start + 1; num < end; num++) {
        const ip = numberIP(num);
        if (
          ip === pool.gateway ||
          pool.excluded.includes(ip) ||
          Object.values(pool.leases).includes(ip) ||
          n.devices.some((d) => d.ports.some((p) => p.ip === ip))
        )
          continue;
        lease = ip;
        break;
      }
    if (!lease) return { ok: false, message: 'DHCP pool exhausted.', path: [] };
    pool.leases[client.mac] = lease;
    cp.ip = lease;
    cp.mask = pool.mask;
    client.gateway = pool.gateway;
    client.dns = pool.dns;
    n.revision++;
    return {
      ok: true,
      message: `DHCP lease ${lease}; gateway ${pool.gateway}; DNS ${pool.dns}.`,
      path: [client.id, server.id],
    };
  }
  return {
    ok: false,
    message: 'No reachable DHCP pool. Check physical links, VLAN, pool and relay.',
    path: [],
  };
}
export function score(passed: boolean, hints: number[], invalid: number, timed = false, minutes = 0) {
  const actions = hints.length + invalid;
  return {
    stars: !passed ? 0 : actions === 0 ? 3 : actions <= 2 ? 2 : 1,
    points: passed
      ? Math.max(
          0,
          100 - hints.reduce((a, b) => a + b * 5, 0) - invalid * 5 + (timed && minutes <= 20 ? 10 : 0),
        )
      : 0,
  };
}
export function validAllocations(n: Network) {
  const a = n.allocations || [];
  if (a.length !== 3) return false;
  const ranges: { lo: number; hi: number }[] = [];
  for (const row of a) {
    const network = ipNumber(row.network),
      mask = ipNumber(row.mask),
      p = prefix(row.mask);
    if (
      network === null ||
      mask === null ||
      p < 24 ||
      p > 30 ||
      !sameSubnet(row.network, '192.168.80.0', '255.255.255.0') ||
      (network & mask) >>> 0 !== network
    )
      return false;
    const size = 2 ** (32 - p);
    if (size - 2 < row.hosts || size / 2 - 2 >= row.hosts) return false;
    ranges.push({ lo: network, hi: network + size - 1 });
  }
  return ranges.every((r, i) => ranges.every((s, j) => i === j || r.hi < s.lo || r.lo > s.hi));
}

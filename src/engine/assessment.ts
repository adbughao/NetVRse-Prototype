import { makeScenario } from './scenarios';
import { ping, type Network, type Device, type Route } from './network';
function validEquivalentRoute(level: string, id: string, route: Route, ipv6: boolean) {
  const n = makeScenario(level, true),
    d = n.devices.find((d) => d.id === id);
  if (!d) return false;
  const key = ipv6 ? 'routes6' : 'routes';
  if (
    !d[key].some((r) => r.network === route.network && r.mask === route.mask) &&
    !(ipv6 ? route.mask === '0' : route.network === '0.0.0.0' && route.mask === '0.0.0.0')
  )
    return false;
  d[key] =
    route.mask === (ipv6 ? '0' : '0.0.0.0')
      ? [route]
      : [...d[key].filter((r) => r.network !== route.network || r.mask !== route.mask), route];
  const hosts = n.devices.filter(
    (d) => ['pc', 'server'].includes(d.kind) && d.ports.some((p) => (ipv6 ? p.ipv6 : p.ip)),
  );
  return (
    hosts.length > 1 &&
    hosts.every((a) =>
      hosts.every(
        (b) =>
          a.id === b.id || ping(n, a.id, ipv6 ? b.ports.find((p) => p.ipv6)!.ipv6 : b.ports[0].ip, false).ok,
      ),
    )
  );
}
// Compare only fields actually committed by this action, not the unfinished whole network.
export function configurationMistake(level: string, before: Network, after: Network) {
  const target = makeScenario(level, true);
  for (const d of after.devices) {
    const old = before.devices.find((x) => x.id === d.id),
      gold = target.devices.find((x) => x.id === d.id);
    if (!old || !gold) continue;
    for (const key of ['gateway', 'dns', 'hostname', 'ssid', 'http', 'ssh'] as (keyof Device)[])
      if (
        JSON.stringify(d[key]) !== JSON.stringify(old[key]) &&
        JSON.stringify(d[key]) !== JSON.stringify(gold[key])
      )
        return true;
    for (const p of d.ports) {
      const op = old.ports.find((x) => x.id === p.id),
        gp = gold.ports.find((x) => x.id === p.id);
      if (!op || !gp) continue;
      for (const key of [
        'ip',
        'mask',
        'ipv6',
        'prefix6',
        'vlan',
        'mode',
        'allowed',
        'native',
        'helper',
        'channel',
        'secure',
        'enabled',
      ] as const)
        if (
          JSON.stringify(p[key]) !== JSON.stringify(op[key]) &&
          JSON.stringify(p[key]) !== JSON.stringify(gp[key])
        )
          return true;
    }
    for (const key of ['routes', 'routes6', 'records'] as const)
      if (JSON.stringify(d[key]) !== JSON.stringify(old[key])) {
        const entries =
          key === 'records' ? Object.entries(d.records).map(([name, ip]) => ({ name, ip })) : d[key];
        const expected =
          key === 'records' ? Object.entries(gold.records).map(([name, ip]) => ({ name, ip })) : gold[key];
        if (
          entries.some(
            (e) =>
              !expected.some((g) => JSON.stringify(e) === JSON.stringify(g)) &&
              (key === 'records' || !validEquivalentRoute(level, d.id, e as Route, key === 'routes6')),
          )
        )
          return true;
      }
    if (
      d.pool &&
      JSON.stringify({ ...d.pool, leases: {} }) !==
        JSON.stringify(old.pool ? { ...old.pool, leases: {} } : undefined) &&
      gold.pool
    ) {
      for (const k of ['network', 'mask', 'gateway', 'dns', 'excluded'] as const)
        if (
          JSON.stringify(d.pool[k]) !== JSON.stringify(old.pool?.[k]) &&
          JSON.stringify(d.pool[k]) !== JSON.stringify(gold.pool[k])
        )
          return true;
    }
  }
  if (JSON.stringify(before.wireless) !== JSON.stringify(after.wireless))
    for (const w of after.wireless || []) {
      const r = after.devices.find((d) => d.id === w.router);
      if (!r || r.ssid !== w.ssid || r.password !== w.password) return true;
    }
  return false;
}
export const isConfigurationCommand = (input: string) =>
  /^(hostname\s|enable secret\s|ip (address|route|default-gateway|helper-address|dhcp excluded-address)\s|ipv6 (address|route)\s|switchport\s|no shutdown$|shutdown$|encapsulation\s|channel-group\s|network\s|default-router\s|dns-server\s)/i.test(
    input.trim(),
  );
export function wrongCable(level: string, n: Network, id: string) {
  const c = n.cables.find((c) => c.id === id);
  if (!c?.a || !c.b) return false;
  const gold = makeScenario(level, true);
  return !gold.cables.some((g) =>
    [JSON.stringify([g.a, g.b]), JSON.stringify([g.b, g.a])].includes(JSON.stringify([c.a, c.b])),
  );
}
// A new Execute press is a distinct attempt, even if it resubmits the same value.
export function repeatedCommandMistake(
  level: string,
  n: Network,
  id: string,
  interfaceId: string,
  input: string,
) {
  const d = n.devices.find((d) => d.id === id),
    gold = makeScenario(level, true).devices.find((d) => d.id === id);
  if (!d || !gold) return false;
  const cmd = input.trim().toLowerCase();
  const p = d.ports.find((p) => p.id === interfaceId),
    gp = gold.ports.find((p) => p.id === interfaceId);
  if (cmd.startsWith('hostname ')) return d.hostname !== gold.hostname;
  if (cmd.startsWith('ip default-gateway ')) return d.gateway !== gold.gateway;
  const fields: /****/ Record<string, (keyof NonNullable<typeof p>)[]> = {
    'ip address ': ['ip', 'mask'],
    'ipv6 address ': ['ipv6', 'prefix6'],
    'ip helper-address ': ['helper'],
    'switchport access vlan ': ['vlan'],
    'switchport trunk allowed vlan ': ['allowed'],
    'switchport trunk native vlan ': ['native'],
    'switchport mode ': ['mode'],
    'channel-group ': ['channel'],
    shutdown: ['enabled'],
    'no shutdown': ['enabled'],
  };
  if (p && gp)
    for (const [syntax, keys] of Object.entries(fields))
      if (cmd.startsWith(syntax))
        return keys.some((key) => JSON.stringify(p[key]) !== JSON.stringify(gp[key]));
  return false;
}

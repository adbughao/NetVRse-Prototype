import { makeScenario } from './scenarios';
import { linkUp, type Network } from './network';
export interface LabStep {
  id: string;
  device: string;
  action: string;
  why: string;
  expected: string;
  valid: (n: Network) => boolean;
}
const equal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
export function solutionGuide(level: string, current?: Network): LabStep[] {
  const gold = makeScenario(level, true),
    initial = makeScenario(level),
    steps: LabStep[] = [];
  const add = (
    device: string,
    id: string,
    action: string,
    why: string,
    expected: string,
    valid: LabStep['valid'],
  ) => steps.push({ device, id: `${level}:${device}:${id}`, action, why, expected, valid });
  for (const c of gold.cables) {
    if (!c.a || !c.b) continue;
    const a = c.a,
      b = c.b;
    add(
      a.device,
      `cable:${a.port}:${b.device}:${b.port}`,
      `Open Cable Inventory. Take an Ethernet cable. Select ${a.device}, attach ${a.port}; select ${b.device}, attach ${b.port}. If a wrong cable occupies either socket, detach that connector in Link Inspector first.`,
      'Both endpoints need an enabled physical path before frames can travel.',
      'Link Inspector reports an active link between these exact endpoints.',
      (n) =>
        n.cables.some(
          (x) => linkUp(n, x) && ((equal(x.a, a) && equal(x.b, b)) || (equal(x.a, b) && equal(x.b, a))),
        ),
    );
  }
  for (const d of gold.devices) {
    const old = initial.devices.find((x) => x.id === d.id)!;
    const actual = current?.devices.find((x) => x.id === d.id);
    const find = (n: Network) => n.devices.find((x) => x.id === d.id);
    for (const p of d.ports) {
      if (
        equal(
          p,
          old.ports.find((x) => x.id === p.id),
        ) &&
        (!current ||
          equal(
            p,
            actual?.ports.find((x) => x.id === p.id),
          ))
      )
        continue;
      const values = `IPv4 ${p.ip || '(empty)'}, mask ${p.mask}, IPv6 ${p.ipv6 || '(empty)'}, IPv6 prefix ${p.prefix6}, enabled ${p.enabled}, mode ${p.mode}, VLAN ${p.vlan}, allowed VLANs ${p.allowed.join(',')}, native VLAN ${p.native}, helper ${p.helper || '(empty)'}, channel ${p.channel}, secure MAC ${p.secure || '(empty)'}`;
      add(
        d.id,
        `port:${p.id}`,
        `Click ${d.id} → config → expand ${p.id}. Set ${values}. Click Apply interface settings. ${p.parent ? `If the subinterface is missing, open Terminal and execute enable, configure terminal, interface ${p.id}, encapsulation dot1Q ${p.vlan}, end, each separately, then return to config.` : ''}`,
        'An interface has its own addressing, administrative state and VLAN policy. The mask identifies local IPv4 destinations; a helper forwards DHCP requests to the named server.',
        'The interface displays the specified settings; later diagnostics verify the path.',
        (n) =>
          equal(
            find(n)?.ports.find((x) => x.id === p.id),
            p,
          ),
      );
    }
    if (d.kind === 'router' || d.kind === 'switch') {
      const commands = [
        'enable',
        'configure terminal',
        `hostname ${d.hostname}`,
        ...(d.secret ? [`enable secret ${d.secret}`] : []),
        ...(d.ssh ? ['ip ssh version 2'] : []),
        'end',
      ];
      add(
        d.id,
        'identity',
        `Click ${d.id} → Terminal. Execute each command separately:\n${commands.join('\n')}\nThe > prompt is user EXEC, # is privileged EXEC, and (config)# accepts settings.`,
        'A hostname identifies the device; an enable secret protects privileged access. Classroom examples are not production password recommendations.',
        'The prompt uses the required hostname and the configuration contains the required secret/SSH setting.',
        (n) =>
          find(n)?.hostname === d.hostname &&
          (!d.secret || find(n)?.secret === d.secret) &&
          (!d.ssh || !!find(n)?.ssh),
      );
    }
    if (
      d.gateway !== old.gateway ||
      d.dns !== old.dns ||
      (current && (d.gateway !== actual?.gateway || d.dns !== actual?.dns))
    )
      add(
        d.id,
        'host',
        `Click ${d.id} → config → Host settings. Set Default gateway to ${d.gateway || '(empty)'} and DNS server to ${d.dns || '(empty)'}. Click Apply host settings.`,
        'The gateway reaches other networks; DNS resolves names. These fields serve different purposes.',
        'Host settings show the specified gateway and DNS server.',
        (n) => find(n)?.gateway === d.gateway && find(n)?.dns === d.dns,
      );
    for (const r of d.routes)
      if (!old.routes.some((x) => equal(x, r)) || (current && !actual?.routes.some((x) => equal(x, r))))
        add(
          d.id,
          `route:${r.network}`,
          `Click ${d.id} → Terminal. Execute separately: end; configure terminal; ip route ${r.network} ${r.mask} ${r.via}; end; show ip route. If the prompt is >, execute enable first.`,
          'A route matches a destination prefix and supplies a next hop. Replies need their own route.',
          'show ip route includes this destination and next hop.',
          (n) => !!find(n)?.routes.some((x) => equal(x, r)),
        );
    for (const r of d.routes6)
      if (!old.routes6.some((x) => equal(x, r)) || (current && !actual?.routes6.some((x) => equal(x, r))))
        add(
          d.id,
          `route6:${r.network}`,
          `Click ${d.id} → Terminal. Execute enable, configure terminal, ipv6 route ${r.network}/${r.mask} ${r.via}, end, show ipv6 route separately.`,
          'IPv6 needs IPv6 routes; IPv4 routes do not provide them.',
          'The IPv6 routing table includes the prefix and next hop.',
          (n) => !!find(n)?.routes6.some((x) => equal(x, r)),
        );
    if (d.pool && (!equal(d.pool, old.pool) || (current && !equal(d.pool, actual?.pool)))) {
      const pool = d.pool;
      add(
        d.id,
        'pool',
        `Click ${d.id} → Terminal. Execute separately:\nenable\nconfigure terminal\n${pool.excluded.map((ip) => `ip dhcp excluded-address ${ip}`).join('\n')}\nip dhcp pool NETVRSE\nnetwork ${pool.network} ${pool.mask}\ndefault-router ${pool.gateway}\ndns-server ${pool.dns}\nend\nshow ip dhcp pool`,
        'DHCP allocates addresses and supplies gateway/DNS settings. Exclusions reserve addresses that must not be leased.',
        'Pool fields match the work order. Actual leases are obtained separately.',
        (n) => {
          const p = find(n)?.pool;
          return (
            !!p &&
            p.network === pool.network &&
            p.mask === pool.mask &&
            p.gateway === pool.gateway &&
            p.dns === pool.dns &&
            pool.excluded.every((ip) => p.excluded.includes(ip))
          );
        },
      );
    }
    for (const [name, ip] of Object.entries(d.records))
      if (old.records[name] !== ip || (current && actual?.records[name] !== ip))
        add(
          d.id,
          `dns:${name}`,
          `Click ${d.id} → services. Enter Record name ${name} and IPv4 address ${ip}; click Save A record.`,
          'DNS translates a readable name into an address; it cannot fix a failed IP path.',
          'The A-record list contains this exact mapping.',
          (n) => find(n)?.records[name] === ip,
        );
    if (d.http !== old.http || (current && d.http !== actual?.http))
      add(
        d.id,
        'http',
        `Click ${d.id} → services. Set HTTP service enabled to ${d.http}.`,
        'HTTP must be running for a web request to succeed even when ping works.',
        'The HTTP service checkbox has the requested state.',
        (n) => find(n)?.http === d.http,
      );
    if (
      d.ssid !== old.ssid ||
      d.password !== old.password ||
      (current && (d.ssid !== actual?.ssid || d.password !== actual?.password))
    )
      add(
        d.id,
        'wireless',
        `Click ${d.id} → services → wireless settings. Set SSID ${d.ssid} and security key ${d.password}. Apply the settings.`,
        'The wireless client needs the authorized network name and matching key.',
        'The configured SSID and key match.',
        (n) => find(n)?.ssid === d.ssid && find(n)?.password === d.password,
      );
    if (d.saved && (d.kind === 'router' || d.kind === 'switch'))
      add(
        d.id,
        'save',
        `Click ${d.id} → Terminal. Execute end, then copy running-config startup-config. If currently at >, execute enable first.`,
        'Running settings are active now; startup settings are their saved copy. Save again after later edits.',
        'The console reports Startup configuration saved.',
        (n) => !!find(n)?.saved,
      );
  }
  if (gold.allocations)
    add(
      'Work Order Board',
      'subnets',
      `Open Work Order Board → Allocation desk. Enter these rows and apply:\n${gold.allocations.map((a) => `${a.name}: ${a.network} mask ${a.mask}, ${a.hosts} hosts`).join('\n')}`,
      'Aligned non-overlapping blocks reserve sufficient host space without wasting an unnecessarily large block.',
      'All allocation rows match the worked solution.',
      (n) => equal(n.allocations, gold.allocations),
    );
  return steps;
}
export function exactSolution(level: string, n: Network) {
  if (level === 'L00')
    return 'Use the conversation Next and Previous buttons, minimize and restore the conversation. Use the movement/teleport controller. Grip the training cube, then grip again to place it. Select PC-01 and Inspect socket ETH0. In PC-01 Terminal execute hostname. Open Tool Tablet and Handbook. Take an Ethernet cable from Cable Inventory: attach PC-01 ETH0 and SW-01 ETH1. Open Link Inspector, detach one end, then attach it again. Request a SIGNAL hint. Open Pause and Save checkpoint. Each operation must actually be performed; reading this hint does not mark it complete.';
  const steps = solutionGuide(level).filter((s) => !s.valid(n));
  const gold = makeScenario(level, true),
    verification: string[] = [];
  for (const d of gold.devices.filter((d) => d.kind === 'pc')) {
    for (const target of gold.devices.filter((t) => t.id !== d.id && t.ports.some((p) => p.ip))) {
      const ip = target.ports.find((p) => p.ip)!.ip;
      verification.push(
        `${d.id} → Terminal: execute ping ${ip}, then tracert ${ip}. Verify a successful reply and inspect the route.`,
      );
    }
  }
  if (['L08', 'L11', 'L12'].includes(level))
    verification.unshift(
      `${level === 'L08' ? 'PC-01' : 'B-01'} → Terminal: execute ipconfig /renew, then ipconfig /all. Verify a lease, gateway and DNS server after the DHCP pool and relay are repaired.`,
    );
  for (const w of gold.wireless || [])
    verification.unshift(
      `${w.router} → services: set SSID ${w.ssid} and key ${w.password}, Apply router settings. ${w.client} → services: enter the same SSID and key and click Associate client.`,
    );
  if (gold.devices.some((d) => d.kind === 'server'))
    verification.push(
      'Use a client → diagnostics → web lookup for archive.netvrse.test; verify DNS resolves to the configured server and HTTP 200 is returned.',
    );
  return (
    (steps
      .map((s, i) => `${i + 1}. ${s.device}\n${s.action}\nWhy: ${s.why}\nVerify: ${s.expected}`)
      .join('\n\n') ||
      'The configuration checks in this guide pass. Run the required communication diagnostics, renew required DHCP leases with ipconfig /renew, resolve archive.netvrse.test in the device diagnostics, verify HTTP, and complete any required incident report using observed results.') +
    '\n\nRequired verification actions:\n' +
    verification.join('\n')
  );
}

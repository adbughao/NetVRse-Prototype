import {
  getDevice,
  port,
  ping,
  resolve,
  requestLease,
  validHost,
  prefix,
  ipNumber,
  ipv6Number,
  type Network,
  type Result,
} from './network';
export interface ConsoleState {
  mode: 'user' | 'privileged' | 'config' | 'interface' | 'vlan' | 'dhcp' | 'line';
  selected: string;
  log: string[];
}
export const freshConsole = (): ConsoleState => ({ mode: 'user', selected: '', log: [] });
export function prompt(n: Network, id: string, c: ConsoleState) {
  const d = getDevice(n, id);
  return d.kind === 'pc' || d.kind === 'server'
    ? `${d.hostname}>`
    : `${d.hostname}${c.mode === 'user' ? '>' : c.mode === 'privileged' ? '#' : `(config${c.mode === 'interface' ? '-if' : c.mode === 'dhcp' ? '-dhcp' : c.mode === 'vlan' ? '-vlan' : c.mode === 'line' ? '-line' : ''})#`}`;
}
function canon(s: string) {
  return s
    .toUpperCase()
    .replace('GIGABITETHERNET', 'G')
    .replace('FASTETHERNET', 'FA')
    .replace('ETHERNET', 'ETH');
}
export function execute(
  n: Network,
  id: string,
  c: ConsoleState,
  input: string,
): { text: string; result?: Result; invalid?: boolean } {
  const d = getDevice(n, id);
  const words = input.trim().split(/\s+/),
    cmd = words.map((w) => w.toLowerCase()),
    raw = cmd.join(' ');
  const fail = (text: string) => ({ text: `% ${text}`, invalid: false });
  const changed = (text = 'Configuration updated.') => {
    d.saved = false;
    n.revision++;
    return { text };
  };
  if (!input.trim()) return { text: '' };
  if (cmd[0] === 'ping' || cmd[0] === 'tracert' || cmd[0] === 'traceroute') {
    const result = ping(n, id, words[1] || '');
    return {
      text:
        cmd[0] === 'ping'
          ? result.message
          : result.path.map((p, i) => `${i + 1}  ${p}`).join('\n') + '\n' + result.message,
      result,
    };
  }
  if (d.kind === 'pc' || d.kind === 'server') {
    if (raw === 'hostname') return { text: d.hostname };
    if (raw === 'ipconfig' || raw === 'ipconfig /all')
      return {
        text: d.ports
          .map(
            (p) =>
              `${p.id}: ${p.ip || 'Unassigned'}  Mask ${p.mask}\nIPv6 ${p.ipv6 || 'Unassigned'}\nGateway ${d.gateway || 'None'}\nDNS ${d.dns || 'None'}\nMAC ${d.mac}`,
          )
          .join('\n'),
      };
    if (raw === 'ipconfig /renew') {
      const result = requestLease(n, id);
      return { text: result.message, result };
    }
    if (raw === 'ipconfig /release') {
      for (const s of n.devices) if (s.pool) delete s.pool.leases[d.mac];
      d.ports[0].ip = '';
      return changed('Lease released.');
    }
    if (raw === 'arp -a') return { text: JSON.stringify(d.arp, null, 2) };
    if (cmd[0] === 'nslookup') {
      const result = resolve(n, id, words[1] || '');
      return { text: result.message, result };
    }
    return fail(
      'Supported PC commands: hostname, ipconfig [/all|/renew|/release], ping, tracert, arp -a, nslookup.',
    );
  }
  if (raw === 'enable' && c.mode === 'user') {
    c.mode = 'privileged';
    return { text: 'Privileged EXEC' };
  }
  if (raw === 'disable') {
    c.mode = 'user';
    return { text: 'User EXEC' };
  }
  if (raw === 'end') {
    c.mode = 'privileged';
    return { text: 'Privileged EXEC' };
  }
  if (raw === 'exit') {
    c.mode = c.mode === 'config' ? 'privileged' : c.mode === 'privileged' ? 'user' : 'config';
    return { text: '' };
  }
  if (raw === 'configure terminal' && c.mode === 'privileged') {
    c.mode = 'config';
    return { text: 'Enter configuration commands, one per line.' };
  }
  if ((raw === 'copy running-config startup-config' || raw === 'write memory') && c.mode === 'privileged') {
    d.saved = true;
    n.revision++;
    return { text: 'Startup configuration saved.' };
  }
  if (cmd[0] === 'show') {
    if (c.mode !== 'privileged') return fail('Use privileged EXEC (#) for show commands.');
    if (raw === 'show ip interface brief' || raw === 'show interfaces')
      return {
        text: d.ports
          .map(
            (p) =>
              `${p.id.padEnd(12)} ${(p.ip || 'unassigned').padEnd(18)} ${p.enabled ? 'up' : 'administratively down'}`,
          )
          .join('\n'),
      };
    if (raw === 'show ip route' || raw === 'show ipv6 route')
      return { text: JSON.stringify(raw.includes('ipv6') ? d.routes6 : d.routes, null, 2) };
    if (raw === 'show mac address-table') return { text: JSON.stringify(d.macTable, null, 2) };
    if (raw === 'show arp') return { text: JSON.stringify(d.arp, null, 2) };
    if (raw === 'show vlan brief' || raw === 'show interfaces trunk' || raw === 'show etherchannel summary')
      return {
        text: d.ports
          .map(
            (p) =>
              `${p.id}: ${p.mode} VLAN ${p.vlan} allowed ${p.allowed.join(',')} native ${p.native} channel ${p.channel}`,
          )
          .join('\n'),
      };
    if (raw === 'show ip dhcp binding' || raw === 'show ip dhcp pool')
      return { text: JSON.stringify(d.pool || {}, null, 2) };
    if (raw === 'show running-config' || raw === 'show startup-config')
      return {
        text:
          raw === 'show startup-config'
            ? d.saved
              ? 'Configuration saved and unchanged.'
              : 'Unsaved changes present.'
            : JSON.stringify(
                {
                  hostname: d.hostname,
                  secret: d.secret ? '[protected]' : 'unset',
                  ports: d.ports,
                  routes: d.routes,
                  ssh: d.ssh,
                },
                null,
                2,
              ),
      };
    return fail('This show command is not supported.');
  }
  if (c.mode === 'config') {
    if (cmd[0] === 'hostname' && words[1]) {
      d.hostname = words[1];
      return changed();
    }
    if (cmd[0] === 'enable' && cmd[1] === 'secret' && words[2]) {
      d.secret = words.slice(2).join(' ');
      return changed();
    }
    if (cmd[0] === 'interface' && words[1]) {
      const id = canon(words[1]);
      if (!d.ports.some((p) => p.id === id)) {
        const parent = id.split('.')[0];
        if (!id.includes('.') || !d.ports.some((p) => p.id === parent)) return fail('Unknown interface.');
        d.ports.push({ ...port(id), parent });
      }
      c.selected = id;
      c.mode = 'interface';
      return { text: `Interface ${id}` };
    }
    if (cmd[0] === 'vlan' && Number(words[1]) > 0 && Number(words[1]) <= 4094) {
      c.selected = words[1];
      c.mode = 'vlan';
      return { text: `VLAN ${words[1]}` };
    }
    if (cmd[0] === 'ip' && cmd[1] === 'route') {
      if (ipNumber(words[2]) === null || prefix(words[3]) < 0 || ipNumber(words[4]) === null)
        return fail('Expected ip route NETWORK MASK NEXT-HOP.');
      d.routes = d.routes.filter((r) => r.network !== words[2] || r.mask !== words[3]);
      d.routes.push({ network: words[2], mask: words[3], via: words[4] });
      return changed();
    }
    if (cmd[0] === 'ipv6' && cmd[1] === 'route') {
      const [network, mask] = words[2]?.split('/') || [];
      if (
        ipv6Number(network || '') === null ||
        Number(mask) < 0 ||
        Number(mask) > 128 ||
        ipv6Number(words[3] || '') === null
      )
        return fail('Expected ipv6 route PREFIX/LENGTH NEXT-HOP.');
      d.routes6.push({ network, mask, via: words[3] });
      return changed();
    }
    if (raw === 'ipv6 unicast-routing') return changed('IPv6 forwarding enabled for configured routes.');
    if (cmd[0] === 'ip' && cmd[1] === 'dhcp' && cmd[2] === 'pool') {
      d.pool ??= { network: '', mask: '255.255.255.0', gateway: '', dns: '', excluded: [], leases: {} };
      c.mode = 'dhcp';
      return { text: 'DHCP pool configuration' };
    }
    if (cmd[0] === 'ip' && cmd[1] === 'dhcp' && cmd[2] === 'excluded-address') {
      d.pool ??= { network: '', mask: '255.255.255.0', gateway: '', dns: '', excluded: [], leases: {} };
      const a = ipNumber(words[3]),
        b = ipNumber(words[4] || words[3]);
      if (a === null || b === null || b < a || b - a > 1024) return fail('Invalid exclusion range.');
      for (let i = a; i <= b; i++) d.pool.excluded.push([24, 16, 8, 0].map((s) => (i >>> s) & 255).join('.'));
      return changed();
    }
    if (cmd[0] === 'ip' && cmd[1] === 'default-gateway' && ipNumber(words[2]) !== null) {
      d.gateway = words[2];
      return changed();
    }
    if (raw === 'ip ssh version 2') {
      d.ssh = true;
      return changed('Educational SSH flag enabled; no real SSH server.');
    }
  }
  if (c.mode === 'interface') {
    const p = d.ports.find((p) => p.id === c.selected)!;
    if (raw === 'no shutdown' || raw === 'shutdown') {
      p.enabled = raw === 'no shutdown';
      return changed();
    }
    if (cmd[0] === 'ip' && cmd[1] === 'address') {
      if (!validHost(words[2] || '', words[3] || ''))
        return fail('Invalid host address or contiguous subnet mask.');
      p.ip = words[2];
      p.mask = words[3];
      return changed();
    }
    if (cmd[0] === 'ipv6' && cmd[1] === 'address') {
      const [ip, len] = words[2]?.split('/') || [];
      if (ipv6Number(ip || '') === null || !len || Number(len) > 128 || Number(len) < 0)
        return fail('Invalid IPv6 address/prefix.');
      p.ipv6 = ip;
      p.prefix6 = Number(len);
      return changed();
    }
    if (cmd[0] === 'ip' && cmd[1] === 'helper-address' && ipNumber(words[2]) !== null) {
      p.helper = words[2];
      return changed();
    }
    if (cmd[0] === 'encapsulation' && cmd[1] === 'dot1q' && p.parent) {
      p.vlan = Number(words[2]);
      return changed();
    }
    if (raw === 'switchport mode access' || raw === 'switchport mode trunk') {
      p.mode = cmd[2] as 'access' | 'trunk';
      return changed();
    }
    if (cmd.slice(0, 3).join(' ') === 'switchport access vlan') {
      const v = Number(words[3]);
      if (!Number.isInteger(v) || v < 1 || v > 4094) return fail('VLAN must be 1–4094.');
      p.vlan = v;
      return changed();
    }
    if (cmd.slice(0, 4).join(' ') === 'switchport trunk allowed vlan') {
      const vs = words[4]?.split(',').map(Number);
      if (!vs || vs.some((v) => !Number.isInteger(v) || v < 1 || v > 4094))
        return fail('Use comma-separated VLAN IDs.');
      p.allowed = vs;
      return changed();
    }
    if (cmd.slice(0, 4).join(' ') === 'switchport trunk native vlan') {
      p.native = Number(words[4]);
      return changed();
    }
    if (cmd[0] === 'channel-group' && cmd[2] === 'mode' && cmd[3] === 'active') {
      p.channel = Number(words[1]);
      return changed();
    }
    if (cmd.slice(0, 3).join(' ') === 'switchport port-security mac-address') {
      if (p.mode !== 'access') return fail('Port security requires access mode.');
      p.secure = words[3];
      return changed();
    }
  }
  if (c.mode === 'dhcp' && d.pool) {
    if (cmd[0] === 'network' && ipNumber(words[1]) !== null && prefix(words[2]) >= 0) {
      d.pool.network = words[1];
      d.pool.mask = words[2];
      return changed();
    }
    if (cmd[0] === 'default-router' && ipNumber(words[1]) !== null) {
      d.pool.gateway = words[1];
      return changed();
    }
    if (cmd[0] === 'dns-server' && ipNumber(words[1]) !== null) {
      d.pool.dns = words[1];
      return changed();
    }
  }
  if (c.mode === 'vlan' && cmd[0] === 'name')
    return changed(`VLAN ${c.selected} label: ${words.slice(1).join(' ')}`);
  return fail(
    `Unsupported command or wrong mode (${c.mode}). Use the Command Generator for supported syntax.`,
  );
}

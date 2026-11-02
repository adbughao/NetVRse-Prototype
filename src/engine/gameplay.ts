import { getDevice, ping, resolve, linkUp, score, validAllocations, type Network } from './network';
export interface Check {
  id: string;
  label: string;
  pass: boolean;
}
export function checks(level: string, n: Network, events: string[], report: string): Check[] {
  const d = (id: string) => getDevice(n, id),
    p = (id: string, port: string) => d(id)?.ports.find((p) => p.id === port);
  const alive = (a: string, b: string) => !!d(a) && !!d(b) && ping(n, a, d(b).ports[0].ip, false).ok;
  const check = (id: string, label: string, pass: boolean) => ({ id, label, pass });
  const tested = events.includes('network-test');
  const links = n.cables.filter((c) => linkUp(n, c)).length;
  if (level === 'L00')
    return [
      check(
        'talk',
        'Navigate a conversation and restore it',
        events.includes('dialogue-next') &&
          events.includes('dialogue-prev') &&
          events.includes('dialogue-restore'),
      ),
      check('move', 'Move or teleport to a floor marker', events.includes('move')),
      check('cube', 'Pick up and place the training cube', events.includes('cube')),
      check(
        'inspect',
        'Inspect PC-01 and an Ethernet port',
        events.includes('inspect') && events.includes('port'),
      ),
      check('command', 'Run hostname in the PC command prompt', events.includes('hostname')),
      check(
        'tablet',
        'Open your Tool Tablet and Handbook',
        events.includes('tablet') && events.includes('handbook'),
      ),
      check('link', 'Connect PC-01 to SW-01 and inspect the link', links > 0 && events.includes('links')),
      check('repair', 'Detach a cable end, then reconnect it', events.includes('disconnect') && links > 0),
      check('hint', 'Request a scripted SIGNAL hint', events.includes('hint')),
      check('save', 'Open Pause and save a checkpoint', events.includes('save')),
    ];
  if (level === 'L01')
    return [
      check(
        'cable',
        'Connect both PCs to the switch',
        ['PC-01', 'PC-02'].every((id) =>
          n.cables.some(
            (c) =>
              linkUp(n, c) &&
              ((c.a?.device === id && c.b?.device === 'SW-01') ||
                (c.b?.device === id && c.a?.device === 'SW-01')),
          ),
        ),
      ),
      check(
        'config',
        'Apply the work-order switch identity and protection',
        d('SW-01')?.hostname === 'SW-LAB' && !!d('SW-01')?.secret,
      ),
      check('saved', 'Save the switch configuration', !!d('SW-01')?.saved),
      check('test', 'Deliver a message and observe its route', tested && alive('PC-01', 'PC-02')),
    ];
  if (level === 'L02')
    return [
      check(
        'mask',
        'Apply the work-order /26 mask on both PCs',
        p('PC-01', 'ETH0')?.mask === '255.255.255.192' && p('PC-02', 'ETH0')?.mask === '255.255.255.192',
      ),
      check('frame', 'Repair the physical route and deliver a frame', tested && alive('PC-01', 'PC-02')),
      check(
        'mac',
        'Observe learned source MAC addresses',
        Object.keys(d('SW-01')?.macTable || {}).length >= 2,
      ),
    ];
  if (level === 'L03')
    return [
      check('ping', 'Verify both LANs can exchange packets', tested && alive('PC-01', 'PC-02')),
      check(
        'arp',
        'Hosts resolve their local gateway',
        !!d('PC-01')?.arp['172.16.10.1'] && !!d('PC-02')?.arp['172.16.20.1'],
      ),
    ];
  if (level === 'L04')
    return [
      check(
        'v6',
        'Configure and test PC-to-router IPv6',
        !!d('PC-01') && ping(n, 'PC-01', '2001:db8:80:1::1', false).ok,
      ),
      check('ipv4', 'Restore the diagnostic IPv4 path', tested && alive('PC-01', 'PC-02')),
      check(
        'vlsm',
        'Allocate minimal aligned, non-overlapping subnets for 45 / 18 / 9 hosts',
        validAllocations(n),
      ),
    ];
  if (level === 'L05')
    return [
      check(
        'web',
        'Restore HTTP and verify the archive service',
        !!d('S-C')?.http && alive('PC-01', 'S-C') && events.includes('web'),
      ),
      check(
        'ssh',
        'Enable protected management and save configuration',
        !!d('R1')?.ssh && !!d('R1')?.secret && !!d('R1')?.saved,
      ),
    ];
  if (level === 'L06')
    return [
      check(
        'lan',
        'Build the office and verify PC and server connectivity',
        tested && alive('PC-01', 'PC-02') && alive('PC-01', 'S-C'),
      ),
      check('service', 'Restore HTTP and save router configuration', !!d('S-C')?.http && !!d('R1')?.saved),
      check(
        'report',
        'Record symptom, hypothesis, test, change and verification',
        report.split('\n').filter((l) => l.trim().length > 8).length >= 5 && events.includes('web'),
      ),
    ];
  if (level === 'L07')
    return [
      check('vlan', 'Restore HR-to-Sales communication', tested && alive('PC-HR', 'PC-SALES')),
      check(
        'management',
        'Preserve tagged management and native VLAN policy',
        [10, 20, 99, 999].every((v) => p('SW-HR', 'G0/1')?.allowed.includes(v)) &&
          p('SW-HR', 'G0/1')?.native === 999,
      ),
    ];
  if (level === 'L08')
    return [
      check(
        'bundle',
        'Match both trunk bundle members',
        ['SW-A', 'SW-B'].every((id) =>
          ['G0/1', 'G0/2'].every((port) => p(id, port)?.channel === 1 && p(id, port)?.mode === 'trunk'),
        ),
      ),
      check(
        'dhcp',
        'Obtain a unique DHCP lease with a reachable gateway',
        !!d('R1')?.pool?.leases[d('PC-01')?.mac] &&
          d('PC-01')?.gateway === '192.168.20.1' &&
          alive('PC-01', 'R1'),
      ),
    ];
  if (level === 'L09')
    return [
      check(
        'security',
        'Allow the authorized client at the switch',
        p('SW-SEC', 'FA0/3')?.secure === d('PC-01')?.mac && alive('PC-01', 'WLAN-R1'),
      ),
      check(
        'wireless',
        'Associate the laptop with NETVRSE-STAFF and reach the router',
        d('WLAN-R1')?.ssid === 'NETVRSE-STAFF' && alive('LAPTOP-01', 'WLAN-R1') && tested,
      ),
    ];
  if (level === 'L10')
    return [
      check(
        'paths',
        'Verify the A–B–C request and return paths',
        tested && alive('A-01', 'B-01') && alive('B-01', 'C-01') && alive('C-01', 'A-01'),
      ),
      check(
        'saved',
        'Save all three routers',
        ['R1', 'R2', 'R3'].every((id) => d(id)?.saved),
      ),
    ];
  if (level === 'L11')
    return [
      check(
        'relay',
        'Renew a reachable remote DHCP lease',
        !!d('R1')?.pool?.leases[d('B-01')?.mac] && alive('B-01', 'S-C'),
      ),
      check(
        'dns',
        'Resolve the archive to its actual server',
        resolve(n, 'C-01', 'archive.netvrse.test', false).address === d('S-C')?.ports[0].ip,
      ),
      check(
        'ipv6',
        'Restore the IPv6 campus request and return paths',
        tested && ping(n, 'A-01', '2001:db8:80:3::20', false).ok,
      ),
    ];
  if (level === 'L12')
    return [
      check('phy', 'Physical campus links', links === 11),
      check('ip', 'Host gateway and return path', alive('C-01', 'A-01')),
      check('vlan', 'Both Building B departments are reachable', alive('B-02', 'A-01')),
      check('route', 'Building A-to-C routing', alive('A-01', 'C-01')),
      check(
        'dhcp',
        'Remote DHCP lease and relay',
        !!d('R1')?.pool?.leases[d('B-01')?.mac] && alive('B-01', 'S-C'),
      ),
      check(
        'dns',
        'Archive DNS record and service',
        resolve(n, 'C-01', 'archive.netvrse.test', false).address === d('S-C')?.ports[0].ip &&
          events.includes('web'),
      ),
      check(
        'report',
        'Document all five troubleshooting stages',
        report.split('\n').filter((l) => l.trim().length > 8).length >= 5,
      ),
    ];
  return [];
}
export { score };

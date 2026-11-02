import { clone, ping, type Network, type Result } from './network';
export interface JourneyStage {
  title: string;
  explanation: string;
  layer: string;
  device?: string;
  headers: string[];
}
export function networkJourney(
  network: Network,
  source: string,
  destination: string,
): { result: Result; stages: JourneyStage[] } {
  const n = clone(network),
    result = ping(n, source, destination, false),
    sender = n.devices.find((d) => d.id === source);
  const stages: JourneyStage[] = [];
  const add = (title: string, layer: string, explanation: string, headers: string[], device?: string) =>
    stages.push({ title, layer, explanation, headers, device });
  add(
    'Create an echo request',
    'Application / diagnostic',
    'You asked the ping tool to test reachability. This is ICMP echo data, not a TCP conversation or a web-page download. A reply must also get back to you.',
    ['Payload: diagnostic echo data'],
    source,
  );
  add(
    'Add the IP information',
    'Network',
    'The IP packet identifies its source and destination. ICMP is carried directly by IP; this example has no TCP or UDP transport header.',
    [
      `Destination IP: ${destination}`,
      `Source interfaces: ${
        sender?.ports
          .map((p) => p.ip || p.ipv6)
          .filter(Boolean)
          .join(', ') || 'no address'
      }`,
      'IP protocol: ICMP; no TCP/UDP ports',
    ],
    source,
  );
  add(
    'Prepare local-link delivery',
    'Data Link',
    'Ethernet wraps the IP packet in a frame for the current link. A MAC address identifies a link-layer interface. For a remote network, the local receiver is normally a gateway, not the final remote host.',
    [
      'Ethernet source: outgoing interface MAC',
      'Ethernet destination: local host or next-hop MAC',
      'IP destination remains the requested address',
    ],
    source,
  );
  add(
    'Send signals',
    'Physical',
    'A connected, enabled medium carries the frame as signals. The simulator checks the actual links and configuration; this drawing does not model real electrical waveforms.',
    ['Bits encode the frame on the medium'],
    source,
  );
  for (const id of result.path.slice(1)) {
    const d = n.devices.find((x) => x.id === id);
    if (!d) continue;
    if (d.kind === 'switch')
      add(
        `Forward at ${id}`,
        'Data Link',
        'The switch uses the source MAC to learn a location and checks the destination MAC within this VLAN. Unknown destinations may be flooded within the VLAN. A switch does not remove the IP header or choose an IP route.',
        [
          `Device: ${id}`,
          `Current VLAN policy: ${d.ports.map((p) => `${p.id}: ${p.mode} VLAN ${p.vlan}`).join('; ')}`,
          'Forwarding shown only along the simulator’s selected path',
        ],
        id,
      );
    else if (d.kind === 'router')
      add(
        `Route at ${id}`,
        'Network',
        'The router removes the incoming link frame, reads the destination IP, and uses its routing table to choose a next hop. It creates an outgoing link frame. IP TTL/hop limit decreases at routers; the diagram explains that rule but does not expose a measured TTL counter.',
        [
          `Destination IP: ${destination}`,
          `Configured routes: ${JSON.stringify(d.routes)}`,
          `IPv6 routes: ${JSON.stringify(d.routes6)}`,
          'Outgoing MAC addressing is specific to the next link',
        ],
        id,
      );
    else
      add(
        `Reach ${id}`,
        'Physical / Data Link',
        'The destination interface receives the frame. Its link information is checked before the IP packet is processed.',
        ['Ethernet information is processed at this endpoint'],
        id,
      );
  }
  if (!result.ok)
    add(
      'Communication stopped',
      'Diagnostic failure',
      result.message,
      [
        'No successful application delivery is claimed.',
        'Check cables, interface addresses, VLANs, gateways and routes.',
      ],
      result.path.at(-1) || source,
    );
  else {
    const last = result.path.at(-1);
    add(
      'Process the IP and ICMP information',
      'Network / diagnostic',
      'The receiving IP stack processes the packet and its ICMP echo request. This is decapsulation: the relevant layer information is processed as data moves upward.',
      ['Ethernet → IP → ICMP echo data'],
      last,
    );
    add(
      'Verify the reply',
      'Diagnostic result',
      result.message,
      [
        'The simulator verified both the request path and the return path.',
        'This proves ICMP reachability; it does not prove DNS or HTTP service.',
      ],
      source,
    );
  }
  return { result, stages };
}

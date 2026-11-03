import { traceEcho, type Network, type FrameHop } from './network';
export interface PduEvent {
  id: string;
  device: string;
  phase: 'request' | 'reply';
  action: string;
  sourceIP: string;
  destinationIP: string;
  inFrame?: FrameHop;
  outFrame?: FrameHop;
  decision: string;
  drop?: boolean;
}
export interface PduRecord {
  id: string;
  source: string;
  destination: string;
  events: PduEvent[];
  ok: boolean;
  message: string;
  snapshot: Network;
  created: number;
}
export function createPdu(n: Network, source: string, destination: string, id: string): PduRecord {
  const t = traceEcho(n, source, destination),
    events: PduEvent[] = [];
  const add = (
    device: string,
    phase: PduEvent['phase'],
    action: string,
    decision: string,
    sourceIP: string,
    destinationIP: string,
    inFrame?: FrameHop,
    outFrame?: FrameHop,
    drop = false,
  ) =>
    events.push({
      id: `${id}:${events.length}`,
      device,
      phase,
      action,
      decision,
      sourceIP,
      destinationIP,
      inFrame,
      outFrame,
      drop,
    });
  const direction = (
    phase: PduEvent['phase'],
    origin: string,
    hops: FrameHop[],
    src: string,
    dst: string,
    ok: boolean,
    path: string[],
    message: string,
  ) => {
    add(
      origin,
      phase,
      phase === 'request' ? 'Create ICMP echo request' : 'Create ICMP echo reply',
      'ICMP is carried directly by IP; there is no TCP or UDP header in this PDU.',
      src,
      dst,
      undefined,
      hops[0],
    );
    hops.forEach((h, i) => {
      const d = n.devices.find((d) => d.id === h.to),
        out = hops[i + 1];
      const action =
        d?.kind === 'switch'
          ? 'Receive and forward Ethernet frame'
          : d?.kind === 'router' && out
            ? 'Receive, route and re-encapsulate'
            : 'Receive packet';
      const decision =
        d?.kind === 'switch'
          ? 'The switch forwards within the permitted local VLAN. The IP addresses and frame source/destination MACs stay unchanged through the switch; the wire tag can change between access and trunk links.'
          : d?.kind === 'router' && out
            ? 'The router chooses the next IP path, removes the incoming link frame and creates a new outgoing frame with next-link MAC addresses. Compare the inbound and outbound frame below.'
            : 'The receiving interface processes the link frame and then the addressed IP/ICMP packet.';
      add(h.to, phase, action, decision, src, dst, h, out);
    });
    if (ok)
      add(
        path.at(-1) || origin,
        phase,
        phase === 'request' ? 'Echo request delivered' : 'Echo reply delivered',
        phase === 'request'
          ? 'The request reached its addressed endpoint. A working return path is still required.'
          : 'The reply returned to the sender. The ICMP exchange succeeded.',
        src,
        dst,
        hops.at(-1),
      );
    else
      add(
        path.at(-1) || origin,
        phase,
        'PDU blocked',
        `${message} A failed link-layer segment is reported at the last known IP device; the engine does not localize an exact discarded switch port.`,
        src,
        dst,
        hops.at(-1),
        undefined,
        true,
      );
  };
  direction(
    'request',
    source,
    t.requestHops,
    t.sourceAddress,
    destination,
    t.request.ok,
    t.request.path,
    t.request.message,
  );
  if (t.reply)
    direction(
      'reply',
      t.target,
      t.replyHops,
      destination,
      t.sourceAddress,
      t.reply.ok,
      t.reply.path,
      t.reply.message,
    );
  const ok = t.request.ok && !!t.reply?.ok;
  return {
    id,
    source,
    destination,
    events,
    ok,
    message: ok
      ? 'ICMP request and reply delivered.'
      : !t.request.ok
        ? t.request.message
        : t.reply?.message || 'Source has no return address.',
    snapshot: n,
    created: Date.now(),
  };
}

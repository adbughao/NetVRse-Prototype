import { useEffect, useState } from 'react';
import { useGame } from '../store';
import { usePdu } from '../pduStore';
import { useWindows } from '../windows';
import { teachingActive } from '../engine/teachingConversation';
import type { FrameHop } from '../engine/network';
import type { PduEvent } from '../engine/pdu';
function FrameFields({ title, frame }: { title: string; frame?: FrameHop }) {
  if (!frame) return null;
  return (
    <section className="pdu-frame">
      <h4>
        {title} · {frame.medium}
      </h4>
      <dl>
        <dt>Physical path</dt>
        <dd>
          {frame.from} / {frame.outPort} → {frame.to} / {frame.inPort}
        </dd>
        <dt>Source MAC</dt>
        <dd>
          <code>{frame.sourceMAC}</code>
        </dd>
        <dt>Destination MAC</dt>
        <dd>
          <code>{frame.destinationMAC}</code>
        </dd>
        <dt>Wire tag</dt>
        <dd>{frame.tag === null ? 'Untagged' : `802.1Q VLAN ${frame.tag}`}</dd>
      </dl>
    </section>
  );
}
function LayerStack({ event }: { event: PduEvent }) {
  const ipv6 = event.sourceIP.includes(':') || event.destinationIP.includes(':');
  return (
    <section className="pdu-layer-stack" aria-label="TCP IP layer reading">
      <b>READ THE DATA NAME AT EACH TCP/IP LAYER</b>
      <div className="pdu-layer application"><strong>Application</strong><span>Ping diagnostic message · echo {event.phase}</span></div>
      <div className="pdu-layer transport"><strong>Transport</strong><span>No TCP/UDP header: ICMP is carried directly by IP</span></div>
      <div className="pdu-layer internet"><strong>Internet</strong><span>{ipv6 ? 'IPv6 / ICMPv6 packet' : 'IPv4 / ICMP packet'} · {event.sourceIP || 'unassigned'} → {event.destinationIP}</span></div>
      <div className="pdu-layer access"><strong>Network access</strong><span>Ethernet frame · local source/destination MAC · {event.inFrame?.tag == null ? 'untagged' : `802.1Q VLAN ${event.inFrame.tag}`}</span></div>
      <div className="pdu-layer physical"><strong>Physical</strong><span>{event.inFrame?.medium || event.outFrame?.medium || 'link medium'} · one hop at a time</span></div>
      <small>At a switch, the frame is forwarded locally. At a router, the IP packet continues but the old frame is removed and a new frame is built for the next link.</small>
      <div className="pdu-osi-map"><strong>OSI learning map</strong><span>OSI 7-5 Application / Presentation / Session → TCP/IP Application</span><span>OSI 4 Transport → TCP/IP Transport</span><span>OSI 3 Network → TCP/IP Internet</span><span>OSI 2 Data Link → TCP/IP Network access</span><span>OSI 1 Physical → TCP/IP Physical</span></div>
    </section>
  );
}
export function PduEventView({ event }: { event: PduEvent }) {
  const s = useGame();
  return (
    <article className={`pdu-detail ${event.drop ? 'pdu-drop' : ''}`}>
      <h3>
        {event.device} · {event.action}
      </h3>
      <p>{event.decision}</p>
      <button
        disabled={!s.network.devices.some((d) => d.id === event.device)}
        onClick={() => {
          useGame.setState({ selected: event.device });
          useWindows.getState().open('device', event.device, 'pdu');
        }}
      >
        Inspect device {event.device}
      </button>
      <section className="memory-note note-definition">
        <b>
          Network layer ·{' '}
          {event.sourceIP.includes(':') || event.destinationIP.includes(':')
            ? 'IPv6 / ICMPv6'
            : 'IPv4 / ICMP'}
        </b>
        <dl>
          <dt>Source IP</dt>
          <dd>
            <code>{event.sourceIP || 'Not assigned'}</code>
          </dd>
          <dt>Destination IP</dt>
          <dd>
            <code>{event.destinationIP}</code>
          </dd>
          <dt>ICMP message</dt>
          <dd>
            Echo {event.phase} · type{' '}
            {event.destinationIP.includes(':')
              ? event.phase === 'request'
                ? 128
                : 129
              : event.phase === 'request'
                ? 8
                : 0}
          </dd>
          <dt>Transport</dt>
          <dd>No TCP/UDP header — ICMP is carried directly by IP.</dd>
        </dl>
      </section>
      <LayerStack event={event} />
      <FrameFields title="Inbound link frame" frame={event.inFrame} />
      <FrameFields title="Outbound link frame" frame={event.outFrame} />
      {event.inFrame && event.outFrame && event.inFrame.sourceMAC !== event.outFrame.sourceMAC && (
        <p className="memory-note note-why">
          <b>Notice the change:</b> this router created a new link frame. Compare the MAC addresses above; the
          end-to-end IP destination stayed the same.
        </p>
      )}
    </article>
  );
}
export function PduRuntime() {
  const s = useGame(),
    p = usePdu();
  useEffect(() => {
    const r = p.records.find((r) => r.id === p.active);
    if (!['freeplay', 'student', 'professor'].includes(s.mode) || s.screen !== 'game' || (r && r.snapshot !== s.network)) p.pause();
  }, [s.mode, s.screen, s.network, p.active, p.records, p.pause]);
  return null;
}
export function DevicePdus({ device }: { device: string }) {
  const p = usePdu(),
    s = useGame();
  return (
    <section>
      <h3>PDU events at {device}</h3>
      <p>
        Select a PDU event to inspect its inbound and outbound headers. Historical records are marked when
        their topology has changed.
      </p>
      {p.records.length === 0 && <p>No PDUs sent yet. Open Send PDU / Simulation to create one.</p>}
      {p.records.map((r) => (
        <details key={r.id} open={r.id === p.active}>
          <summary>
            {r.id} · {r.source} → {r.destination} {r.snapshot !== s.network ? '· OLD TOPOLOGY' : ''}
          </summary>
          {r.events
            .filter((e, index) => e.device === device && index <= (p.positions[r.id] || 0))
            .map((e) => (
              <PduEventView key={e.id} event={e} />
            ))}
        </details>
      ))}
      <button onClick={() => s.open('pdu')}>Open PDU simulation</button>
    </section>
  );
}
export function PduPanel() {
  const s = useGame(),
    p = usePdu();
  const [source, setSource] = useState(
    s.network.devices.find((d) => d.kind === 'pc')?.id || s.network.devices[0]?.id || '',
  );
  const [destination, setDestination] = useState(
    s.network.devices.filter((d) => d.kind === 'pc')[1]?.ports[0].ip || '',
  );
  const r = p.records.find((r) => r.id === p.active),
    event = r?.events[p.index],
    stale = !!r && r.snapshot !== s.network,
    activeSource = s.network.devices.some((d) => d.id === source)
      ? source
      : s.network.devices.find((d) => d.kind === 'pc')?.id || s.network.devices[0]?.id || '';
  const teaching = s.mode === 'professor' || teachingActive(s);
  return (
    <section className="pdu-panel">
      <h3>Send PDU · ICMP packet journey {teaching ? '· Guided lesson' : ''}</h3>
      <p>
        A PDU is a unit of network data. Send an echo request, watch the envelope cross the real topology, and
        inspect the packet and link frames at each device.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          p.send(activeSource, destination);
        }}
      >
        <label>
          PDU source
          <select aria-label="PDU source" value={activeSource} onChange={(e) => setSource(e.target.value)}>
            {!s.network.devices.length && <option value="">Add a device first</option>}
            {s.network.devices.map((d) => (
              <option key={d.id}>{d.id}</option>
            ))}
          </select>
        </label>
        <label>
          PDU destination IP
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
            placeholder="IPv4 or IPv6 address"
          />
        </label>
        <button className="primary" disabled={!activeSource}>
          Send PDU
        </button>
      </form>
      {r && (
        <>
          <label>
            PDU history
            <select aria-label="PDU history" value={p.active} onChange={(e) => p.select(e.target.value)}>
              {p.records.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.id} · {r.source} → {r.destination}
                </option>
              ))}
            </select>
          </label>
          <p role="status">
            {stale
              ? 'OLD TOPOLOGY — playback stopped. Send a new PDU after configuration changes.'
              : p.index === r.events.length - 1
                ? r.message
                : `Event ${p.index + 1} of ${r.events.length} · ${p.playing ? 'Playing' : 'Paused'}`}
          </p>
          <div className="chips">
            <button onClick={p.previous} disabled={stale || p.index === 0}>
              Previous event
            </button>
            <button onClick={p.next} disabled={stale || p.index === r.events.length - 1}>
              Next event
            </button>
            <button onClick={p.play} disabled={stale || p.index === r.events.length - 1}>
              Play PDU
            </button>
            <button onClick={p.pause}>Pause PDU</button>
            <button onClick={p.replay} disabled={stale}>
              Replay PDU
            </button>
            <button onClick={p.clear}>Clear PDUs</button>
          </div>
          <ol className="pdu-events">
            {r.events.map((e, i) => (
              <li key={e.id}>
                <button aria-current={i === p.index ? 'step' : undefined} onClick={() => p.inspect(i)}>
                  <span>{i + 1}</span> {e.device} · {e.phase} · {e.action}
                </button>
              </li>
            ))}
          </ol>
          {event && <PduEventView event={event} />}
        </>
      )}
      <p className="muted">
        This traces the simulator’s selected forwarding path, including the independently checked return path.
        It does not simulate every flooded frame, electrical signal or hardware timer.
      </p>
      {teaching && <p className="pdu-teaching-note"><b>Guided reading:</b> step through every event. At each hop, compare the unchanged end-to-end IP addresses with the local Ethernet MAC addresses. A router creates a new frame; a switch forwards the existing local frame.</p>}
    </section>
  );
}

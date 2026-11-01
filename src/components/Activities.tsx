import { useState } from 'react';
import { useGame } from '../store';
import { getDevice, ipNumber, validAllocations } from '../engine/network';
export function SubnetWorkspace() {
  const s = useGame();
  const rows = s.network.allocations || [];
  const [feedback, setFeedback] = useState('');
  return (
    <section className="activity">
      <h3>Address District • Allocation desk</h3>
      <p>
        Divide 192.168.80.0/24 for HR (45 hosts), Sales (18), and Reception (9). Use the smallest sufficient
        blocks. Assign aligned networks without overlap.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          s.mutate((n) => {
            n.allocations = rows.map((r, i) => ({
              ...r,
              network: String(data.get(`network${i}`)),
              mask: String(data.get(`mask${i}`)),
            }));
            const valid = validAllocations(n);
            setFeedback(
              valid
                ? 'All three allocations fit the work order.'
                : 'Check host capacity, network alignment and overlap.',
            );
            if (!valid) s.mistake();
          });
        }}
      >
        {rows.map((r, i) => (
          <div key={r.name}>
            <b>
              {r.name} · {r.hosts} hosts
            </b>
            <div className="form-grid">
              <label>
                Network address
                <input name={`network${i}`} defaultValue={r.network} placeholder="Your subnet network" />
              </label>
              <label>
                Subnet mask
                <input name={`mask${i}`} defaultValue={r.mask} placeholder="Your dotted mask" />
              </label>
            </div>
          </div>
        ))}
        <button className="primary">Apply subnet allocations</button>
        {feedback && <p>{feedback}</p>}
      </form>
      <NumberWorkspace />
    </section>
  );
}
export function NumberWorkspace() {
  const [value, setValue] = useState(''),
    [base, setBase] = useState('decimal');
  const radix = base === 'binary' ? 2 : base === 'hex' ? 16 : 10;
  const valid =
    (radix === 2 ? /^[01]{1,8}$/ : radix === 16 ? /^[\da-f]{1,2}$/i : /^\d{1,3}$/).test(value) &&
    parseInt(value, radix) <= 255;
  const n = parseInt(value, radix);
  return (
    <details>
      <summary>Number workspace • Explore one octet</summary>
      <label>
        Representation
        <select value={base} onChange={(e) => setBase(e.target.value)}>
          <option>decimal</option>
          <option>binary</option>
          <option>hex</option>
        </select>
      </label>
      <label>
        Your octet
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter a value to experiment"
        />
      </label>
      {valid ? (
        <pre>
          Decimal {n} · Binary {n.toString(2).padStart(8, '0')} · Hex{' '}
          {n.toString(16).toUpperCase().padStart(2, '0')}
        </pre>
      ) : (
        <p className="muted">Enter one valid 8-bit octet.</p>
      )}
    </details>
  );
}
export function WirelessSettings({ id }: { id: string }) {
  const s = useGame(),
    d = getDevice(s.network, id);
  const [feedback, setFeedback] = useState('');
  const router = d.kind === 'router' || d.kind === 'ap';
  return (
    <details>
      <summary>Wireless {router ? 'router setup' : 'association'} • Simplified authentication</summary>
      <p className="muted">SSID and security key must match. Radio propagation is not simulated.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            ssid = String(f.get('ssid')),
            password = String(f.get('password'));
          if (!ssid || password.length < 8) {
            setFeedback('Enter an SSID and a key of at least eight characters.');
            return;
          }
          s.mutate((n) => {
            if (router) {
              Object.assign(getDevice(n, id), { ssid, password });
            } else {
              n.wireless = (n.wireless || []).filter((w) => w.client !== id);
              n.wireless.push({ client: id, router: String(f.get('router')), ssid, password });
            }
          });
          setFeedback('Wireless settings saved. Run a ping to test association and reachability.');
        }}
      >
        {!router && (
          <label>
            Wireless router
            <select name="router">
              {s.network.devices
                .filter((d) => d.kind === 'router' || d.kind === 'ap')
                .map((d) => (
                  <option key={d.id}>{d.id}</option>
                ))}
            </select>
          </label>
        )}
        <label>
          SSID
          <input name="ssid" defaultValue={router ? d.ssid : ''} />
        </label>
        <label>
          Security key
          <input name="password" type="password" defaultValue={router ? d.password : ''} />
        </label>
        <button className="primary">{router ? 'Apply router settings' : 'Associate client'}</button>
        {feedback && <p>{feedback}</p>}
      </form>
    </details>
  );
}
export function GuidedExperiments() {
  const s = useGame();
  const [step, setStep] = useState(0),
    [topic, setTopic] = useState('encapsulation');
  const lessons: Record<string, { title: string; steps: string[] }> = {
    encapsulation: {
      title: 'From a message to bits',
      steps: [
        'Application: the sender creates a message for the receiver.',
        'Transport: TCP groups data into segments and tracks acknowledgements. UDP sends datagrams without that delivery guarantee.',
        'Network: an IP packet carries source and destination IP addresses. Kori helps explain this layer.',
        'Data link: an Ethernet frame adds source and next-hop MAC addresses. Pip handles local delivery.',
        'Physical: bits travel over a working medium. Run a real ping in the Network Map to inspect your simulated path.',
      ],
    },
    tcp: {
      title: 'TCP / UDP observation',
      steps: [
        'TCP: sequence 1, 2, 3 are sent.',
        'Simulated loss: segment 2 is missing. The receiver acknowledges contiguous data.',
        'TCP retransmits the missing segment; the receiver assembles ordered data.',
        'UDP: datagrams 1, 2, 3 are sent. If 2 is lost, UDP itself does not retransmit it. Applications may add their own reliability.',
      ],
    },
    stp: {
      title: 'STP, EtherChannel and gateway redundancy',
      steps: [
        'Two physical switch paths can form a Layer 2 loop. STP keeps a loop-free active tree.',
        'If the forwarding path fails, STP may activate an alternate. This card is conceptual; convergence timers are not simulated.',
        'EtherChannel combines compatible physical members into a logical link. Configure matching trunk and channel-group settings in the L08 equipment.',
        'FHRP provides a shared gateway identity across routers. This build explains the role; it does not emulate an HSRP election.',
      ],
    },
    ipv6: {
      title: 'IPv6 dynamic allocation',
      steps: [
        'A router advertises a prefix to its local IPv6 link.',
        'SLAAC lets the host construct an address using that prefix.',
        'DHCPv6 can supply additional parameters or address state depending on the deployment.',
        'IPv6 Neighbor Discovery resolves local-link neighbors; IPv4 ARP is a different protocol. Manual IPv6 addressing is interactive in the equipment panels.',
      ],
    },
  };
  const lesson = lessons[topic];
  return (
    <details>
      <summary>Guided observation bench • Tier B / C</summary>
      <label>
        Demonstration
        <select
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value);
            setStep(0);
          }}
        >
          {Object.entries(lessons).map(([k, l]) => (
            <option key={k} value={k}>
              {l.title}
            </option>
          ))}
        </select>
      </label>
      <div className="observation">
        <div className="packet-stack">
          {['Message', 'Segment', 'Packet', 'Frame', 'Bits'].map((x, i) => (
            <span key={x} style={{ opacity: i <= step ? 1 : 0.3 }}>
              {x}
            </span>
          ))}
        </div>
        <p>{lesson.steps[step]}</p>
        <button disabled={!step} onClick={() => setStep(step - 1)}>
          Previous
        </button>
        <button
          disabled={step === lesson.steps.length - 1}
          onClick={() => {
            setStep(step + 1);
            s.event('observation');
          }}
        >
          Observe next →
        </button>
      </div>
      <p className="muted">Scripted conceptual visualization. No score is awarded here.</p>
    </details>
  );
}

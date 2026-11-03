import { useState } from 'react';
import { useWindows } from '../windows';
import { linkUp } from '../engine/network';
import { moveRack } from '../engine/layout';
import { useGame } from '../store';
import { cast } from '../content/cast';
import { Portrait } from './Portrait';
const roles = [
  [
    'PIP',
    'Local delivery',
    'I help an Ethernet frame reach another device on the same local network. I check the next device’s MAC address, like checking a name badge.',
    'Ethernet frame · source/destination MAC · physical link',
  ],
  [
    'SWI',
    'Local sorting',
    'I learn which MAC address is reached through each switch port. I keep deliveries inside the right VLAN, like sorting mail into separate departments.',
    'Switch · access port · trunk · VLAN · MAC table',
  ],
  [
    'KORI',
    'Addressed delivery',
    'I keep the original sender and final receiver IP addresses with a packet while it travels between networks.',
    'IP packet · source/destination IP · subnet',
  ],
  [
    'ROUX',
    'Route planning',
    'When a destination is outside your local subnet, I use a route map to choose the next router. The reply needs a route back too.',
    'Router · default gateway · routing table · next hop',
  ],
  [
    'DOTTI',
    'Address registration',
    'I lend each arriving client an unused IP address, subnet mask, gateway and DNS address. Reserved addresses stay out of the lending pool.',
    'DHCP · pool · exclusion · lease · relay',
  ],
  [
    'MIRA',
    'Name lookup',
    'Tell me a name such as archive.netvrse.test, and I look up its IP address. A correct name lookup does not guarantee that the website service is running.',
    'DNS · A record · hostname · lookup',
  ],
];
export function Registry() {
  const [selected, setSelected] = useState('PIP');
  const row = roles.find((r) => r[0] === selected)!;
  return (
    <>
      <h3>How a delivery moves through NetVRse</h3>
      <p>
        These people operate equipment. Their responsibilities fit together; they are not ranked by
        importance.
      </p>
      <div className="registry-chart">
        {[
          ['Local delivery', ['PIP', 'SWI']],
          ['Between networks', ['KORI', 'ROUX']],
          ['Shared support services', ['DOTTI', 'MIRA']],
        ].map(([title, ids]) => (
          <section key={title as string}>
            <h3>{title}</h3>
            <div className="registry-flow">
              {(ids as string[]).map((id) => (
                <button key={id} aria-pressed={selected === id} onClick={() => setSelected(id)}>
                  {cast[id].name}
                  <small>{cast[id].role}</small>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <article className="registry-detail">
        <Portrait speaker={selected} />
        <h2>
          {cast[selected].name} · {cast[selected].role}
        </h2>
        <p>{row[2]}</p>
        <h3>My equipment and information</h3>
        <p>{row[3]}</p>
        <h3>When to ask me</h3>
        <p>
          {selected === 'MIRA'
            ? 'The IP address responds, but a website name does not.'
            : selected === 'DOTTI'
              ? 'Your computer has not received an address, or received the wrong gateway.'
              : selected === 'ROUX'
                ? 'Local devices communicate, but a different network cannot be reached.'
                : selected === 'SWI'
                  ? 'A local path is blocked by a port or VLAN setting.'
                  : selected === 'KORI'
                    ? 'You need to tell whether a destination is local or remote.'
                    : 'A cable is missing, a port is disabled, or a local frame cannot be delivered.'}
        </p>
      </article>
    </>
  );
}
export function BeginnerGuide() {
  return (
    <>
      <h2>Start here: two computers want to talk</h2>
      <p>
        A network is simply connected devices exchanging information. A device can be a computer, printer,
        phone or server. You will build connections and change settings, then test what happens.
      </p>
      {[
        [
          '1. Connect the hardware',
          'Take an Ethernet cable. Put one connector into a computer’s Ethernet socket and the other into a switch socket. Use a separate cable for each computer. A green light means a physical link exists; it does not mean all settings are correct.',
        ],
        [
          '2. Give devices addresses',
          'An IP address identifies a network connection, like a street address. A subnet mask tells the computer which addresses are nearby. Computers on the same subnet can communicate through a switch. Each device needs its own address.',
        ],
        [
          '3. Reach another network',
          'A default gateway is the local router’s address. Your computer gives remote deliveries to that router. Roux’s route map tells routers where to forward them. Both the outgoing delivery and its reply need working paths.',
        ],
        [
          '4. Test before changing more',
          'Use ping with a destination address to ask for a reply. If it fails, inspect one thing at a time: cable, enabled port, IP and mask, gateway, VLAN and routes. Tracert shows the simulated path. Write down the symptom, your idea, the test, the change and the result.',
        ],
        [
          '5. Use names and services',
          'DNS turns a readable name into an IP address. DHCP lends addresses automatically. HTTP is the website service. A computer may answer ping even when its website is switched off. Check these separately.',
        ],
        [
          '6. Save your work',
          'On a router or switch, enter enable, then configure terminal to change settings. Use end to leave configuration mode, then copy running-config startup-config to save. Pause → Save checkpoint saves the whole game on this browser.',
        ],
      ].map(([title, text]) => (
        <article className="handbook-entry" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
      <h3>Words you will see in the device window</h3>
      <p>
        <b>Source</b> means sender. <b>Destination</b> means receiver. <b>Interface</b> means a device’s
        connection. <b>Enabled</b> means allowed to operate. <b>Link down</b> means no usable physical
        connection. <b>Configuration</b> means settings you choose.
      </p>
      <h3>A small example</h3>
      <p>
        PC-A (192.168.1.10) → switch → PC-B (192.168.1.20), both using mask 255.255.255.0. These are on the
        same local network. This example explains the idea; use your chapter’s own work order when playing.
      </p>
    </>
  );
}
export function CablePicker() {
  const s = useGame();
  const choice = useWindows((s) => s.cableChoice),
    setChoice = (value: string) => useWindows.setState({ cableChoice: value as 'straight' | 'cross' });
  return (
    <>
      <h3>Choose your cable</h3>
      <label>
        Cable tray
        <select value={choice} onChange={(e) => setChoice(e.target.value)}>
          <option value="straight">Copper Ethernet · straight-through patch cable</option>
          <option value="cross">Copper Ethernet · crossover cable</option>
        </select>
      </label>
      <p>
        {choice === 'straight'
          ? 'Use this everyday RJ45 cable to connect a computer to a switch or a switch to a router.'
          : 'Crossover cables swap transmit/receive pairs. This prototype assumes modern auto-MDI/MDIX Ethernet ports, so both copper choices can establish a compatible link.'}
      </p>
      <button
        className="primary"
        data-demo-control="cable:take"
        onClick={() => {
          s.takeCable(choice as 'straight' | 'cross');
          useGame.setState({
            notice: `${choice === 'straight' ? 'Straight-through' : 'Crossover'} Ethernet cable selected. Choose the first socket.`,
          });
        }}
      >
        Take selected cable
      </button>
      <button onClick={() => s.open('links')}>Inspect, reconnect or return a cable</button>
      <h3>Cables already in this scene</h3>
      {s.network.cables.map((c) => (
        <div className="port-row" key={c.id}>
          <b>{c.id}</b>
          <small>
            {c.a ? `${c.a.device} / ${c.a.port}` : 'Loose end A'} ↔{' '}
            {c.b ? `${c.b.device} / ${c.b.port}` : 'Loose end B'} ·{' '}
            {linkUp(s.network, c) ? 'LINK UP' : 'LINK DOWN'}
          </small>
          <button
            onClick={() => {
              useGame.setState({ held: { cable: c.id, side: c.a ? 'b' : 'a' } });
              s.open('links');
            }}
          >
            Select cable
          </button>
        </div>
      ))}
      {s.mode === 'freeplay' && (
        <>
          <h3>Device inventory</h3>
          <h3>Server racks</h3>
          <p>
            Use Device Inspector → Placement to mount a router or switch. Moving a rack also moves its mounted
            equipment and cable anchors.
          </p>
          {s.network.racks?.map((r) => (
            <div key={r.id}>
              <b>{r.id}</b>
              <div className="chips">
                {['Left', 'Right', 'Forward', 'Back'].map((label, i) => (
                  <button
                    key={label}
                    aria-label={`${r.id} ${label}`}
                    onClick={() =>
                      s.mutate((n) =>
                        moveRack(n, r.id, i < 2 ? (i % 2 ? 1 : -1) : 0, i >= 2 ? (i % 2 ? 1 : -1) : 0),
                      )
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() =>
              s.mutate((n) => {
                n.racks ??= [];
                const i = n.racks.length + 1;
                n.racks.push({ id: `RACK-${String(i).padStart(2, '0')}`, position: [6, 0, (i - 1) * 3 - 1] });
              })
            }
          >
            + Server rack
          </button>
          {(['pc', 'switch', 'router', 'server', 'ap'] as const).map((k) => (
            <button key={k} onClick={() => s.spawn(k)}>
              + {k}
            </button>
          ))}
          <button onClick={() => s.start('freeplay', 'L00', true)}>Start empty sandbox</button>
          <button onClick={() => s.start('freeplay', 'L00')}>Load starter topology</button>
          <button onClick={s.save}>Save sandbox</button>
          <button onClick={() => s.load('freeplay')}>Load sandbox</button>
        </>
      )}
    </>
  );
}

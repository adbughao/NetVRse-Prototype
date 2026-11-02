import { useGame } from '../store';
import { linkUp } from '../engine/network';
export function L01Guide() {
  const s = useGame();
  if (s.level !== 'L01' || s.attemptActive) return null;
  const sw = s.network.devices.find((d) => d.id === 'SW-01');
  const log = s.console['SW-01']?.log || [];
  const steps = [
    {
      title: 'Connect PC-01 to the switch',
      why: 'An Ethernet cable carries signals between two ports. Open Cable Inventory, take a straight cable, click PC-01 and attach ETH0, then click SW-01 and attach ETH1.',
      pass: s.network.cables.some(
        (c) =>
          linkUp(s.network, c) &&
          [c.a?.device, c.b?.device].includes('PC-01') &&
          [c.a?.device, c.b?.device].includes('SW-01'),
      ),
    },
    {
      title: 'Connect PC-02 to the switch',
      why: 'The switch is a meeting point for the computers. Take another cable. Attach PC-02 ETH0 to SW-01 ETH2. Open Link Inspector to see both links.',
      pass: s.network.cables.some(
        (c) =>
          linkUp(s.network, c) &&
          [c.a?.device, c.b?.device].includes('PC-02') &&
          [c.a?.device, c.b?.device].includes('SW-01'),
      ),
    },
    {
      title: 'Enter privileged EXEC',
      why: 'Click SW-01 and its Terminal tab. The > prompt means user EXEC. Execute enable. The # prompt confirms privileged EXEC, which permits administrative commands.',
      pass: log.includes('> enable'),
    },
    {
      title: 'Enter global configuration',
      why: 'Execute configure terminal. The (config)# prompt means settings can now be changed. Command Generator can prepare syntax, but Execute performs the action.',
      pass: log.includes('> configure terminal'),
    },
    {
      title: 'Give the switch its work-order name',
      why: 'Execute hostname SW-LAB. A hostname is a readable label used to identify this switch; it does not change the PC addresses.',
      pass: sw?.hostname === 'SW-LAB',
    },
    {
      title: 'Protect administrative access',
      why: 'Execute enable secret followed by a password you choose. This protects privileged access. Use a strong secret in real networks; this simulator is a classroom model.',
      pass: !!sw?.secret,
    },
    {
      title: 'Save the configuration',
      why: 'Execute end to return to #. Execute copy running-config startup-config. Running settings are the current configuration; startup settings are the saved copy.',
      pass: !!sw?.saved,
    },
    {
      title: 'Send and trace a message',
      why: 'PC-01 already has 192.168.1.10 and PC-02 has 192.168.1.20. Open PC-01 Terminal. Execute ping 192.168.1.20. A successful reply proves communication in both directions. Execute tracert 192.168.1.20 to inspect the simulated path. A switch learns source MAC addresses; it does not assign IP addresses. L01 needs no DHCP.',
      pass: s.events.includes('network-test'),
    },
  ];
  const current = steps.find((x) => !x.pass);
  return (
    <section className="work-brief">
      <h3>SWI · Learn the local network</h3>
      <p>
        A port is a socket. A cable joins two sockets. A switch learns which port leads toward each device and
        forwards Ethernet frames through the network.
      </p>
      <h4>Current action: {current?.title || 'All listed practice checks passed'}</h4>
      <p>{current?.why || 'Review the results before starting an independent attempt.'}</p>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <strong>
              {step.pass ? '✓' : '○'} {step.title}
            </strong>
            <p>{step.why}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { linkUp, type Network } from './network';
export function dialogueGate(id: string, n: Network, events: string[]): string | null {
  const gates: Record<string, { pass: boolean; instruction: string }> = {
    'DL-0051': {
      pass: events.includes('cube'),
      instruction:
        'Pick up and place the orange training cube before continuing. Click it or use a controller Grip.',
    },
    'DL-0053': {
      pass: events.includes('move'),
      instruction: 'Move with WASD or select the glowing floor marker to teleport.',
    },
    'DL-0056': {
      pass: events.includes('inspect'),
      instruction: 'Select PC-01 to open its Device Inspector.',
    },
    'DL-0059': { pass: events.includes('port'), instruction: 'Inspect the Ethernet socket on PC-01.' },
    'DL-0062': {
      pass: events.includes('hostname'),
      instruction: 'Open PC-01 → Terminal, choose hostname and Execute.',
    },
    'DL-0065': {
      pass: events.includes('tablet') && events.includes('handbook'),
      instruction: 'Open the Tool Tablet, then the Authority Handbook.',
    },
    'DL-0068': {
      pass: n.cables.some((c) => linkUp(n, c)),
      instruction: 'Attach both cable ends to compatible Ethernet sockets.',
    },
    'DL-0070': {
      pass: events.includes('disconnect') && events.includes('links') && n.cables.some((c) => linkUp(n, c)),
      instruction: 'Open Link Inspector, detach a cable end, then reconnect it and observe LINK UP.',
    },
  };
  return gates[id] && !gates[id].pass ? gates[id].instruction : null;
}

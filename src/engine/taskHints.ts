import { checks } from './gameplay';
import { solutionGuide, type LabStep } from './solutionGuide';
import { makeScenario } from './scenarios';
import type { Network } from './network';
import type { TeachingLine } from './teachingConversation';

// Scopes are authored per objective; never substitute the entire level answer.
const scopes: Record<string, Record<string, RegExp>> = {
  L01: { cable: /:cable:/, config: /:SW-01:identity$/, saved: /:SW-01:save$/, test: /:(cable:|port:|host$)/ },
  L02: { mask: /:PC-0[12]:port:/, frame: /:(cable:|port:|host$)/, mac: /:(cable:|port:|host$)/ },
  L03: { ping: /:(cable:|port:|host$|route:)/, arp: /:(cable:|port:|host$|route:)/ },
  L04: { v6: /:(PC-01|R1):port:/, ipv4: /:(cable:|port:|host$|route:)/, vlsm: /:subnets$/ },
  L05: { web: /:(cable:|port:|host$|http$|dns:)/, ssh: /:R1:(identity|save)$/ },
  L06: { lan: /:(cable:|port:|host$)/, service: /:(http|save)$/, report: /$^/ },
  L07: { vlan: /:(cable:|port:|host$)/, management: /:SW-HR:port:G0\/1$/ },
  L08: { bundle: /:SW-[AB]:port:G0\/[12]$/, dhcp: /:(cable:|port:|pool$)/ },
  L09: { security: /:(cable:|port:|host$)/, wireless: /:wireless$/ },
  L10: { paths: /:(cable:|port:|host$|route:)/, saved: /:save$/ },
  L11: { relay: /:(cable:|port:|host$|pool$|route:)/, dns: /:(dns:|host$)/, ipv6: /:(route6:|port:)/ },
  L12: {
    phy: /:cable:/,
    ip: /:C-01:host$|:route:/,
    vlan: /:SW-B:port:|:R2:port:/,
    route: /:route:/,
    dhcp: /:pool$|:R2:port:G0\/0\.10$/,
    dns: /:S-C:(dns:|http$)|:C-01:host$/,
    report: /$^/,
  },
};
export const orientationActions: Record<string, string> = {
  talk: 'Click Next in the conversation, click Previous, click its minimize button, then click Restore dialogue on the taskbar. Verify the conversation returns.',
  move: 'Use WASD/arrows to move, or click a floor teleport ring. You can also open the controller overlay and press its movement/teleport control. Verify your position changes.',
  cube: 'Click the training cube to pick it up, then click it again to place it; alternatively press the controller Grip control twice. Verify the cube is placed again.',
  inspect:
    'Click PC-01, open Device Inspector, and click Inspect socket ETH0. Verify the socket information appears.',
  command:
    'Click PC-01 → Terminal. Type hostname in the command field and click Execute. Verify the console displays the computer name.',
  tablet: 'Click Tool Tablet on the taskbar, then click Handbook. Verify both windows open.',
  link: 'Click Cables on the taskbar → select Ethernet → Take selected cable. Click PC-01 → ports → Attach ETH0. Click SW-01 → ports → Attach ETH1. Click Link Inspector on the taskbar and verify LINK UP.',
  repair:
    'Click Link Inspector on the taskbar. Find the PC-01–SW-01 cable and click Detach for its SW-01 connector. Click SW-01 → ports → Attach ETH1 to reconnect the held connector. Verify LINK UP.',
  hint: 'Open Work Order Board → Help with. Select this objective, then click Light hint, Medium hint or Direct hint. Orientation hints are free.',
  save: 'Click Pause on the taskbar → Save checkpoint. Verify the saved-checkpoint notice appears.',
};
const firstClick = (action: string) => action.split(/\.\s|\n/)[0];
export function teachingHint(line: TeachingLine, rung: number) {
  const label = line.objective || 'Current teaching step';
  const where = line.target ? `Device: ${line.target}. ` : '';
  const action = line.action.replace(/then continue\./g, 'then click Next instruction.');
  const text =
    rung === 1
      ? `${where}Start here: ${firstClick(action)}. Follow the highlighted device or control; this hint does not perform the action.`
      : rung === 2
        ? `${where}Click-by-click procedure:\n${action}\nCheck: ${line.result}`
        : `${where}Exact action for this teaching step:\n${action}\nWhy: ${line.text}\nVerify: ${line.result}\nPerform the action yourself, then click Next instruction when it unlocks.`;
  return {
    id: line.id,
    text: `SIGNAL — ${['LIGHT CLUE', 'MEDIUM GUIDANCE', 'DIRECT ANSWER'][rung - 1]} · ${label}\n${text}`,
  };
}
function procedure(s: LabStep) {
  const key = s.id.split(':')[2],
    target = `Click ${s.device}`;
  if (key === 'cable')
    return `Click Cables → select Ethernet → Take selected cable. ${target} → ports → Attach ${s.id.split(':')[3]}. Click ${s.id.split(':')[4]} → ports → Attach ${s.id.split(':')[5]}. Open Link Inspector to check these endpoints or detach a misplaced connector.`;
  if (key === 'port')
    return `${target} → config → expand ${s.id.split(':').slice(3).join(':')}. Edit the required interface fields, then click Apply interface settings.`;
  if (key === 'identity')
    return `${target} → Terminal or Generator. Execute enable, then configure terminal. Use hostname followed by the required name and enable secret followed by the password parameter; execute each command separately, then end.`;
  if (key === 'save')
    return `${target} → Terminal. Enter privileged EXEC (#), execute copy running-config startup-config, then show startup-config. In Generator choose save, leave its parameter empty, Copy to terminal and Execute.`;
  if (key === 'host')
    return `${target} → config → Host settings. Edit Default gateway and DNS server as required, then click Apply host settings.`;
  if (key === 'route' || key === 'route6')
    return `${target} → Terminal. Execute enable and configure terminal; enter ${key === 'route6' ? 'ipv6 route' : 'ip route'} with destination, prefix/mask and next-hop parameters. Execute end, then show ${key === 'route6' ? 'ipv6' : 'ip'} route.`;
  if (key === 'pool')
    return `${target} → Terminal. Enter enable → configure terminal → ip dhcp pool NETVRSE. Set network, default-router and dns-server with the work-order parameters; end and inspect show ip dhcp pool. Renew the client's lease afterward.`;
  if (key === 'dns')
    return `${target} → services → DNS A records. Enter Record name and IPv4 address, then click Save A record.`;
  if (key === 'http')
    return `${target} → services → HTTP service enabled. Enable the service, then test it from a client → diagnostics → Local browser → Open address.`;
  if (key === 'wireless')
    return `${target} → services → wireless settings. Set the SSID and security key and apply them; use the same values on the laptop and click Associate client.`;
  return 'Click Work Order Board → Allocation desk. Enter each network, subnet mask and host requirement, then apply the allocation rows.';
}
function verification(level: string, task: string) {
  const gold = makeScenario(level, true);
  const ip = (id: string) => gold.devices.find((d) => d.id === id)?.ports[0].ip || '';
  const pair = (a: string, b: string) =>
    `Click ${a} → Terminal. Execute ping ${ip(b)}, then tracert ${ip(b)} separately. Verify a successful reply and inspect the path. Click ${b} → Terminal and execute ping ${ip(a)} to verify the return path.`;
  const renew = `Click ${level === 'L08' ? 'PC-01' : 'B-01'} → Terminal. Execute ipconfig /renew, then ipconfig /all. Verify the assigned address, mask, gateway and DNS server. `;
  const web = `Click ${level === 'L11' || level === 'L12' ? 'C-01' : 'PC-01'} → diagnostics → Local browser. In Hostname or IPv4 enter archive.netvrse.test, then click Open address. Verify the resolved address is ${ip('S-C')} and HTTP 200 appears.`;
  if (task === 'report')
    return (
      'Click Work Order Board → Incident report. Write five separate lines (each longer than eight characters): Symptom, Hypothesis, Test, Change and Verification. Describe your actual observed failure, suspected cause, diagnostic output, repair and successful retest. Do not invent results.' +
      (level === 'L06' ? `\n${web}` : '')
    );
  if (['phy', 'cable', 'bundle', 'management'].includes(task))
    return 'Click Link Inspector on the taskbar to inspect the live endpoints and LINK UP/DOWN. Click the named device → config and expand its port to verify the required interface settings; the selected work-order check must turn green.';
  if (task === 'config')
    return 'Click SW-01 → Terminal. Execute end, then show running-config. Verify the required hostname and secret in the output. This hint does not save the configuration or complete another objective.';
  if (task === 'saved' || task === 'ssh')
    return `Click ${level === 'L01' ? 'SW-01' : 'R1'} → Terminal. Execute end, then show startup-config. Verify Startup configuration saved. ${level === 'L10' ? 'Repeat on R2 and R3.' : ''}`;
  if (task === 'mask')
    return 'Click PC-01 → config → expand ETH0. Read the mask; repeat on PC-02. Both masks must be 255.255.255.192 (/26).';
  if (task === 'vlsm')
    return 'Click Work Order Board → Allocation desk → apply the three rows. Verify sufficient hosts, minimal aligned blocks and no overlaps.';
  if (task === 'v6')
    return 'Click PC-01 → Terminal. Execute ping 2001:db8:80:1::1. Verify an IPv6 reply from R1.';
  if (task === 'ipv6')
    return 'Click A-01 → Terminal. Execute ping 2001:db8:80:3::20, then tracert 2001:db8:80:3::20. Click C-01 → Terminal and execute ping 2001:db8:80:1::20. Verify both IPv6 directions.';
  if (task === 'dns' && level === 'L11')
    return `Click C-01 → Terminal. Execute nslookup archive.netvrse.test. Verify the returned address is ${ip('S-C')}. DNS resolves the name; an HTTP service test belongs to a different task.`;
  if (task === 'dns' || task === 'web') return web;
  if (task === 'service')
    return `${web}\nClick R1 → Terminal; execute end, then copy running-config startup-config.`;
  if (task === 'dhcp' || task === 'relay')
    return renew + pair(level === 'L08' ? 'PC-01' : 'B-01', level === 'L08' ? 'R1' : 'S-C');
  if (task === 'wireless') {
    const w = gold.wireless![0];
    return `Click ${w.router} → services: set SSID ${w.ssid} and key ${w.password}; click Apply router settings. Click ${w.client} → services: enter the same SSID and key, then click Associate client.\n${pair(w.client, w.router)}`;
  }
  if (task === 'security') return pair('PC-01', 'WLAN-R1');
  if (task === 'paths') return `${pair('A-01', 'B-01')}\n${pair('B-01', 'C-01')}\n${pair('C-01', 'A-01')}`;
  if (level === 'L12' && task === 'ip') return pair('C-01', 'A-01');
  if (level === 'L12' && task === 'vlan') return pair('B-02', 'A-01');
  if (level === 'L12' && task === 'route') return pair('A-01', 'C-01');
  if (task === 'vlan') return pair('PC-HR', 'PC-SALES');
  if (task === 'lan') return `${pair('PC-01', 'PC-02')}\n${pair('PC-01', 'S-C')}`;
  if (task === 'arp')
    return `${pair('PC-01', 'PC-02')}\nClick each PC → diagnostics → Address resolution; inspect the learned local gateway address.`;
  if (task === 'mac')
    return `${pair('PC-01', 'PC-02')}\nClick SW-01 → Terminal; execute enable, then show mac address-table. Verify at least two learned source MAC addresses.`;
  return pair('PC-01', 'PC-02') + (level === 'L01' ? '\nDHCP is not required in L01.' : '');
}
export function taskHint(
  level: string,
  n: Network,
  events: string[],
  report: string,
  rung: number,
  selected?: string,
) {
  const unfinished = checks(level, n, events, report).filter((c) => !c.pass);
  const task = unfinished.find((c) => c.id === selected) || unfinished[0];
  if (!task)
    return {
      id: '',
      text: 'Every required check currently passes. Review the results and continue the story.',
    };
  const tier = Math.max(1, Math.min(3, rung));
  const steps = solutionGuide(level, n).filter((s) => scopes[level]?.[task.id]?.test(s.id) && !s.valid(n));
  const verify = level === 'L00' ? orientationActions[task.id] : verification(level, task.id);
  const next = steps[0];
  const consoleHelp = steps.some((s) => /:(identity|save|route|route6|pool)(:|$)/.test(s.id))
    ? 'Before switch/router commands: if the prompt contains (config...), execute end first. At > execute enable; at # skip a leading enable. Then enter configure terminal only when changing settings. Execute each line separately.\n\n'
    : '';
  const text =
    tier === 1
      ? `Start here: ${firstClick(next ? procedure(next) : verify)}. ${next ? next.why : 'Perform this objective’s check and read its actual result.'}`
      : tier === 2
        ? `${steps.map(procedure).join('\n\n') || firstClick(verify)}\nThen verify: ${verify}`
        : `You must apply them yourself; this hint performs no actions. Only this objective and its necessary prerequisites are shown.\n\n${consoleHelp}${steps.map((s, i) => `${i + 1}. ${s.device}\n${s.action}\nWhy: ${s.why}\nVerify: ${s.expected}`).join('\n\n')}\n\nRequired verification actions:\n${verify}`;
  return {
    id: task.id,
    text: `SIGNAL — ${['LIGHT CLUE', 'MEDIUM GUIDANCE', 'DIRECT ANSWER'][tier - 1]} for ${task.label}\n\n${text}`,
  };
}

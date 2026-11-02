import type { TeachingLine } from './teachingConversation';
import type { Game } from '../store';
import { useWindows } from '../windows';
import { makeScenario } from './scenarios';
import { linkUp, ping } from './network';
import { checks } from './gameplay';
export function l01Dialogue(): TeachingLine[] {
  const lines: TeachingLine[] = [],
    gold = makeScenario('L01', true),
    sw = gold.devices.find((d) => d.id === 'SW-01')!;
  const add = (
    speaker: string,
    text: string,
    action: string,
    result: string,
    valid: (s: Game) => boolean = () => true,
    target?: string,
    objective = 'Understand the laboratory',
  ) =>
    lines.push({ id: `L01:LAB2:${lines.length}`, speaker, text, action, result, valid, target, objective });
  const visible = (kind: string, device?: string) =>
    useWindows
      .getState()
      .items.some((w) => w.kind === kind && (!device || w.deviceId === device) && !w.minimized);
  const tab = (device: string, name: string) => (s: Game) =>
    s.events.includes(`device-tab:${device}:${name}`) && visible('device', device);
  const accepted = (s: Game, id: string, cmd: string) => {
    const log = s.console[id]?.log || [];
    return log.some((l, i) => l === `> ${cmd}` && !!log[i + 1] && !log[i + 1].startsWith('%'));
  };
  const command = (
    id: string,
    cmd: string,
    meaning: string,
    objective: string,
    check: (s: Game) => boolean = () => true,
  ) =>
    add(
      'SIGNAL',
      meaning,
      `Click ${id} → Terminal OR Generator. Execute ${cmd} as one command. In Generator, select the keyword and supply only the required parameter value, then Copy to terminal and Execute. Leave the parameter empty when this command needs none.`,
      `The console accepted ${cmd}. Inspect its output and current prompt before continuing.`,
      (s) => accepted(s, id, cmd) && check(s),
      id,
      objective,
    );
  add(
    'PIP',
    'We will build my local delivery route together. A PC sends and receives data. A switch is the meeting point that forwards Ethernet frames between its ports. A port is the socket, and an Ethernet cable joins two sockets.',
    'Read this explanation. We will perform every step together.',
    'Next we will take the first cable.',
  );
  for (const [pc, port] of [
    ['PC-01', 'ETH1'],
    ['PC-02', 'ETH2'],
  ]) {
    const objective = `Connect ${pc} to SW-01`;
    add(
      'PIP',
      `${pc} needs its own cable to SW-01. We must take a cable before trying to attach a plug.`,
      'Click Cables in the bottom toolbar. This opens Cable Inventory.',
      'Cable Inventory is open.',
      (s) => s.events.includes('inventory') && visible('inventory'),
      undefined,
      objective,
    );
    add(
      'SIGNAL',
      'The Cable tray lists straight-through and crossover Ethernet cables. Use the straight-through patch cable for a PC-to-switch connection. This prototype models modern auto-MDI/MDIX ports, so crossover can also link; we choose the ordinary patch cable for this exercise.',
      'In Cable tray choose Copper Ethernet · straight-through patch cable. It may already be selected.',
      'The straight-through cable type is selected.',
      () => useWindows.getState().cableChoice === 'straight',
      undefined,
      objective,
    );
    add(
      'SIGNAL',
      'Selecting a cable type does not pick up a cable. Take selected cable creates a real cable in the scene and puts one connector in your hand.',
      'Click Take selected cable.',
      'You are holding a fresh straight-through Ethernet cable.',
      (s) => {
        const c = s.network.cables.find((c) => c.id === s.held?.cable);
        return !!c && c.type === 'straight' && !c.a && !c.b;
      },
      undefined,
      objective,
    );
    add(
      'SIGNAL',
      `${pc} has an Ethernet socket named ETH0. We will attach one end there first.`,
      `Click the 3D device labeled ${pc}, or use Show ${pc}. Its Device Inspector opens.`,
      `${pc} is selected and its inspector is open.`,
      (s) => s.selected === pc && visible('device', pc),
      pc,
      objective,
    );
    add(
      'SIGNAL',
      'Info lists the physical Ethernet sockets. An unattached connector is not yet a working link.',
      `In ${pc} Inspector choose info. Find ETH0. Click Attach connector beside ETH0. If you lost the held connector after loading, open Cables and Select cable on the existing cable card before returning here.`,
      `${pc} ETH0 holds the first connector. The other end still needs the switch.`,
      (s) => s.network.cables.some((c) => c.type === 'straight' && c.a?.device === pc && c.a.port === 'ETH0'),
      pc,
      objective,
    );
    add(
      'SWI',
      `Keep the other end of that same cable. ETH${port.slice(3)} is the switch socket reserved for ${pc} in this work order.`,
      `Click SW-01 or Show SW-01. Choose info. Find ${port}.`,
      'The switch inspector is open. Now attach the remaining connector.',
      (s) => s.selected === 'SW-01' && visible('device', 'SW-01'),
      'SW-01',
      objective,
    );
    add(
      'SIGNAL',
      `A cable must join the correct two devices. Two separate loose cables do not form a path.`,
      `Click Attach connector beside SW-01 ${port}.`,
      `${pc} ETH0 and SW-01 ${port} are connected by the same active cable.`,
      (s) =>
        s.network.cables.some(
          (c) =>
            linkUp(s.network, c) &&
            c.a?.device === pc &&
            c.a.port === 'ETH0' &&
            c.b?.device === 'SW-01' &&
            c.b.port === port,
        ),
      'SW-01',
      objective,
    );
    add(
      'PIP',
      'Let’s check what we did. One method is Link Inspector: it shows both endpoints and calculates whether the link is active.',
      'Open Cables, then click Inspect, reconnect or return a cable. Read the endpoints and LINK UP status.',
      'Link Inspector is visible with the live cable information.',
      (s) => s.events.includes('links') && visible('links'),
      undefined,
      objective,
    );
    add(
      'SIGNAL',
      'Another method is to inspect a device’s socket and its link indicator. This does not send a network message and does not prove IP communication.',
      `Click ${pc} → info → Inspect socket beside ETH0.`,
      `${pc} ETH0 was inspected. We have checked the physical connection in a second way.`,
      (s) => s.events.includes(`port-inspected:${pc}:ETH0`),
      pc,
      objective,
    );
  }
  add(
    'PIP',
    'Now deliberately test a fault. Disconnecting a connector should turn a working physical link into a down link. This is how we can distinguish a cable problem from an addressing problem.',
    'Open Link Inspector. Find PC-02 ETH0 ↔ SW-01 ETH2. Click Detach on the SW-01 end.',
    'The PC-02 cable has a loose switch end and is no longer an active link.',
    (s) => s.network.cables.some((c) => c.a?.device === 'PC-02' && c.b === null && !linkUp(s.network, c)),
    undefined,
    'Check and repair a physical fault',
  );
  add(
    'SIGNAL',
    'You are holding the loose end. Reconnect it to restore the same path; do not take a new cable.',
    'Click SW-01 → info → Attach connector at ETH2. Then inspect LINK UP again.',
    'The PC-02-to-switch path is active again.',
    (s) =>
      s.network.cables.some(
        (c) =>
          c.a?.device === 'PC-02' && c.b?.device === 'SW-01' && c.b.port === 'ETH2' && linkUp(s.network, c),
      ),
    'SW-01',
    'Check and repair a physical fault',
  );
  add(
    'SWI',
    'Next objective: give the switch its required name and protect administrative access. Physical cabling does not set those values. We will use the console and its Command Generator.',
    'Click SW-01. Open Device Inspector.',
    'SW-01 is selected.',
    (s) => s.selected === 'SW-01' && visible('device', 'SW-01'),
    'SW-01',
    'Set switch identity and protection',
  );
  add(
    'SIGNAL',
    'You have two ways to enter a command. Terminal lets you type the complete command. Generator builds the same command from a keyword and parameter fields. Both send commands to the same simulated device; neither is a separate switch.',
    'Select Terminal. Read the current prompt.',
    'Terminal is open.',
    tab('SW-01', 'terminal'),
    'SW-01',
    'Learn Terminal and Generator',
  );
  add(
    'SIGNAL',
    'The prompt ending in > is user EXEC. In this simulator you can test with ping or tracert, and use enable to enter privileged EXEC. Configuration commands such as hostname belong in global configuration mode, not here.',
    'Look at the > prompt, then continue. If you already changed modes, execute end, then disable to return to user EXEC for this exercise.',
    'Now use enable to change command mode.',
    (s) => s.console['SW-01']?.mode === 'user' || !s.console['SW-01'],
    'SW-01',
    'Learn IOS command modes',
  );
  command(
    'SW-01',
    'enable',
    'enable enters privileged EXEC. The prompt changes from > to #. It does not enter configuration mode yet.',
    'Learn IOS command modes',
    (s) => s.console['SW-01']?.mode === 'privileged',
  );
  add(
    'SIGNAL',
    'At privileged EXEC (#), use show running-config to inspect active settings; show startup-config to inspect save status; show interfaces or show ip interface brief for interfaces; show mac address-table for learned Ethernet locations. copy running-config startup-config saves changes. configure terminal enters global configuration. These are the commands we need in L01.',
    'Execute show interfaces in SW-01 Terminal. Inspect the listed interfaces and status.',
    'The console displays the real interface information.',
    (s) => accepted(s, 'SW-01', 'show interfaces'),
    'SW-01',
    'Learn privileged inspection commands',
  );
  add(
    'SIGNAL',
    'Let’s practice the Generator too. It helps assemble command syntax, but you still need the correct IOS mode.',
    'Click generator inside SW-01 Inspector.',
    'The embedded Generator tab is open.',
    tab('SW-01', 'generator'),
    'SW-01',
    'Learn Terminal and Generator',
  );
  add(
    'SIGNAL',
    'configure terminal is the complete command: it needs no extra parameter. It enters global configuration from privileged EXEC.',
    'In Generator’s Command selector choose configure terminal. Leave the parameter field empty.',
    'The Generator has selected configure terminal.',
    () => useWindows.getState().generators['SW-01']?.template === 'configure terminal',
    'SW-01',
    'Learn Terminal and Generator',
  );
  add(
    'SIGNAL',
    'Copy prepares the text; it does not execute the command or change a device setting.',
    'Click Copy to terminal.',
    'The actual Copy action placed configure terminal in the terminal input.',
    (s) => s.events.includes('generator-copy:SW-01:configure terminal'),
    'SW-01',
    'Learn Terminal and Generator',
  );
  command(
    'SW-01',
    'configure terminal',
    'Now click Execute. The prompt becomes (config)#. This is global configuration mode. configure terminal is the command that enters that mode; “global EXEC” is not its name.',
    'Enter global configuration',
    (s) => s.console['SW-01']?.mode === 'config',
  );
  add(
    'SIGNAL',
    'In global configuration, hostname sets the device name, enable secret sets the privileged-access secret, and interface enters settings for one interface. end returns to privileged EXEC. Do not enter the save command here: return to # first.',
    'Read the command meanings, then continue.',
    'We will now set the hostname.',
  );
  command(
    'SW-01',
    `hostname ${sw.hostname}`,
    `hostname is the command keyword. ${sw.hostname} is its parameter: the name to assign. You can choose another name in Freeplay, but this work order requires ${sw.hostname}. Type a space between hostname and the name. The prompt changes to show the new name; the device ID stays SW-01.`,
    'Set switch identity and protection',
    (s) => s.network.devices.find((d) => d.id === 'SW-01')?.hostname === sw.hostname,
  );
  add(
    'SIGNAL',
    `An enable secret is a password for privileged access. In real IOS, returning from user EXEC with enable requires authentication when configured. This prototype stores and checks the secret setting but does not present a password-login prompt. For this guided example the required password parameter is ${sw.secret}. This classroom example is not a production password recommendation.`,
    `Open generator. Select enable secret. Enter ${sw.secret} in Your parameter values.`,
    `Generator now builds enable secret ${sw.secret}.`,
    () => {
      const g = useWindows.getState().generators['SW-01'];
      return g?.template === 'enable secret' && g.value === sw.secret;
    },
    'SW-01',
    'Set switch identity and protection',
  );
  add(
    'SIGNAL',
    `The keyword is enable secret. The parameter ${sw.secret} is the password you want stored, not the name of the command. Copying alone still does not apply it.`,
    `Click Copy to terminal for enable secret ${sw.secret}.`,
    'The password-setting command has been copied, but must still be executed.',
    (s) => s.events.includes(`generator-copy:SW-01:enable secret ${sw.secret}`),
    'SW-01',
    'Set switch identity and protection',
  );
  command(
    'SW-01',
    `enable secret ${sw.secret}`,
    'Execute the prepared command while the prompt is (config)#. This changes the secret setting, not the hostname or IP addresses.',
    'Set switch identity and protection',
    (s) => s.network.devices.find((d) => d.id === 'SW-01')?.secret === sw.secret,
  );
  command(
    'SW-01',
    'end',
    'The next objective is saving. First execute end to leave global configuration. The # prompt means privileged EXEC accepts the save command.',
    'Save the switch configuration',
    (s) => s.console['SW-01']?.mode === 'privileged',
  );
  command(
    'SW-01',
    'show running-config',
    'running-config is the current active configuration. Inspect it now: the hostname should be SW-LAB and the secret should be shown as protected. This inspection does not save anything.',
    'Save the switch configuration',
  );
  command(
    'SW-01',
    'copy running-config startup-config',
    'copy names an operation, running-config is its source and startup-config is its destination. This stores the active settings as the startup copy. In Generator, choose save and leave the parameter empty. Unsaved settings are not retained by a real device after restart; this prototype reports saved/unsaved state without simulating a hardware reboot.',
    'Save the switch configuration',
    (s) => !!s.network.devices.find((d) => d.id === 'SW-01')?.saved,
  );
  command(
    'SW-01',
    'show startup-config',
    'Now verify the save rather than assuming it happened. The simulator should report Configuration saved and unchanged. If you edit a setting afterward, save again.',
    'Save the switch configuration',
  );
  for (const pc of gold.devices.filter((d) => d.kind === 'pc')) {
    add(
      'KORI',
      `The next objective is actual message delivery. ${pc.id} already has IPv4 address ${pc.ports[0].ip} and mask ${pc.ports[0].mask}. An IP address identifies the interface; this mask places these two computers on the same local IPv4 network. We do not need DHCP or a gateway for this local L01 exchange.`,
      `Click ${pc.id} → config. Expand ETH0 and read its address and mask; do not replace them.`,
      `${pc.id} configuration is open and its address is correct.`,
      (s) =>
        tab(pc.id, 'config')(s) &&
        s.events.includes(`port-editor-open:${pc.id}:ETH0`) &&
        s.network.devices.find((d) => d.id === pc.id)?.ports[0].ip === pc.ports[0].ip,
      pc.id,
      'Deliver a message and observe its route',
    );
  }
  for (const [source, target] of [
    ['PC-01', 'PC-02'],
    ['PC-02', 'PC-01'],
  ]) {
    const address = gold.devices.find((d) => d.id === target)!.ports[0].ip;
    for (const verb of ['ping', 'tracert']) {
      const cmd = `${verb} ${address}`;
      add(
        verb === 'ping' ? 'SIGNAL' : 'KORI',
        verb === 'ping'
          ? `ping sends an ICMP echo request and waits for a reply. We use it to test whether ${source} can reach ${target} and receive a response. The address ${address} is the destination parameter. A successful physical link alone does not prove this exchange works. ICMP is carried directly by IP, without a TCP/UDP header.`
          : `tracert reveals the simulated path to ${address}. It helps locate a failed path rather than merely reporting reachability. Real traceroute identifies routed hops; this educational simulator also lists switching devices on its selected path.`,
        `Click ${source} → Terminal. Execute ${cmd} as one command. Read the reply/path output.`,
        `${cmd} received a successful reply through the current topology.`,
        (s) => {
          const log = s.console[source]?.log || [];
          return (
            ping(s.network, source, address, false).ok &&
            log.some((l, i) => l === `> ${cmd}` && log[i + 1]?.includes('Reply from'))
          );
        },
        source,
        'Deliver a message and observe its route',
      );
    }
  }
  command(
    'SW-01',
    'show mac address-table',
    'The switch learns source MAC addresses from arriving Ethernet frames. Now that both PCs sent traffic, inspect the table and match the learned locations to the connected ports. A MAC location is a Layer 2 forwarding entry, not an IP route.',
    'Observe what the switch learned',
    (s) => Object.keys(s.network.devices.find((d) => d.id === 'SW-01')?.macTable || {}).length >= 2,
  );
  add(
    'SIGNAL',
    'You have taken cables, connected and repaired links, used Terminal and Generator, changed IOS modes, set command parameters, saved the switch, and verified real communication. Now we will reset this practice solution before your independent attempt.',
    'Finish the guided conversation.',
    'NOW YOUR TURN is unlocked.',
    (s) => checks('L01', s.network, s.events, s.report).every((c) => c.pass),
  );
  return lines;
}

import type { Game } from '../store';
import { solutionGuide } from './solutionGuide';
import { makeScenario } from './scenarios';
import { checks } from './gameplay';
import { useWindows } from '../windows';
import { ping } from './network';
import { l01Dialogue } from './l01Dialogue';
import { operationTopics, formatMeaningForLevel, introductionTopics, commandParameters } from './lessonMeaning';
export interface TeachingLine {
  topics?: string[];
  objective?: string;
  id: string;
  speaker: string;
  text: string;
  action: string;
  result: string;
  target?: string;
  valid: (s: Game) => boolean;
}
const cache = new Map<string, TeachingLine[]>();
function explainLines(lines: TeachingLine[], level: string) {
  const used = new Set(lines.flatMap((l) => operationTopics(l.action, level)));
  const introductory = introductionTopics(level).filter((id) => !used.has(id));
  return lines.map((line, i) => {
    const topics = [...new Set([...operationTopics(line.action, level), ...(i === 0 ? introductory : [])])];
    return {
      ...line,
      topics,
      text: `${line.text}\n\n${commandParameters(line.action)}${formatMeaningForLevel(topics, level)}`,
    };
  });
}
export const teachingCompletionFlag = (level: string) =>
  level === 'L01' ? 'L01_LAB2_COMPLETE' : `${level}_GUIDED_COMPLETE`;
export const teachingActive = (s: Game) =>
  (s.mode === 'student' || !!s.teachingPreview) &&
  s.level !== 'L00' &&
  s.journey.phase === 'training' &&
  !s.attemptActive &&
  !s.flags.includes(teachingCompletionFlag(s.level));
export function teachingLines(level: string): TeachingLine[] {
  if (cache.has(level)) return cache.get(level)!;
  if (level === 'L01') {
    const lines = explainLines(l01Dialogue(), level);
    cache.set(level, lines);
    return lines;
  }
  const lines: TeachingLine[] = [],
    gold = makeScenario(level, true),
    initial = makeScenario(level);
  const add = (
    speaker: string,
    text: string,
    action: string,
    result: string,
    valid: TeachingLine['valid'],
    target?: string,
  ) => lines.push({ id: `${level}:TEACH:${lines.length}`, speaker, text, action, result, valid, target });
  const topics: Record<string, string> = {
    L01: 'A network lets computers exchange information. Ethernet is the technology used on these local wired links. A port is the socket where its cable plugs in. A switch forwards Ethernet frames using MAC addresses; a router joins IP networks. We will connect two PCs, protect the switch and actually test a message.',
    L02: 'Decimal counts with ten digits. Binary uses 0 and 1; its place values are powers of two. Hexadecimal uses 0–9 and A–F, and each digit represents four bits. An IPv4 mask separates network bits from host bits. We will repair a link, use a /26 mask, and observe the switch learning MAC addresses.',
    L03: 'A gateway is a router interface on the host’s own network. Hosts send remote packets to that gateway. The router looks up the destination network and creates a new Ethernet frame for its outgoing link. Both the request and its reply need a working path.',
    L04: 'Subnetting divides an address block into aligned smaller networks. A /26 has 64 addresses and ordinarily 62 usable host addresses. Network and broadcast addresses are not ordinary host addresses. VLSM chooses the smallest sufficient block for each group. IPv6 uses 128 bits and has no broadcast address.',
    L05: 'IP reachability, DNS name lookup and HTTP web service are separate checks. TCP provides a reliable ordered byte stream; UDP sends datagrams without that service. SSH protects management access. We will distinguish a failed service from a failed network path.',
    L06: 'A troubleshooting hypothesis is a possible cause you can test. We will build the LAN, test the actual paths and services, and record symptom, hypothesis, test, change and verification. A command succeeding is evidence about a setting; it is not proof that the whole service works.',
    L07: 'VLANs split one physical switching system into separate Layer 2 broadcast domains. Access ports belong to a VLAN; trunks carry permitted VLANs. Router subinterfaces supply gateways between VLANs. We will inspect each of these settings separately.',
    L08: 'Redundancy gives an alternate path. STP prevents Layer 2 loops; EtherChannel groups compatible physical links. HSRP and SLAAC are conceptual observations in this prototype. Our real configuration practice repairs the simplified bundle and DHCP allocation.',
    L09: 'Port security restricts accepted source MAC addresses. Wireless association requires the correct SSID and security key. These are different checks: a working wire does not prove a client has joined the wireless network.',
    L10: 'A route tells a router how to reach a destination prefix. The next hop must be reachable. The most specific matching prefix wins; a default route handles other destinations. Every request also needs a reply path. We will configure the missing routes and verify them.',
    L11: 'A DHCP relay forwards a client’s request to a remote server. DNS maps readable names to addresses. IPv6 needs its own routes. We will renew a real lease, repair the archive record, and separately verify IPv4, IPv6 and service behavior.',
    L12: 'Several faults may exist together. We will inspect physical links, addressing, VLANs, routing, DHCP and DNS individually. Each repair needs evidence from the real simulator. Only then will you document and solve the independent work order.',
  };
  add(
    'SIGNAL',
    topics[level] || 'We will inspect, configure and verify the network together.',
    'Read the concept explanation, then continue.',
    'You now know the purpose of this laboratory.',
    () => true,
  );
  for (const step of solutionGuide(level)) {
    const leasedClient = level === 'L08' ? 'PC-01' : ['L11', 'L12'].includes(level) ? 'B-01' : '';
    if (step.device === leasedClient && step.id.endsWith(':host')) continue;
    const d = gold.devices.find((x) => x.id === step.device);
    const npc = step.id.includes(':cable:')
      ? 'PIP'
      : step.id.endsWith(':pool')
        ? 'DOTTI'
        : step.id.includes(':dns:')
          ? 'MIRA'
          : d?.kind === 'router'
            ? 'ROUX'
            : d?.kind === 'switch'
              ? 'SWI'
              : step.id.includes('dns')
                ? 'MIRA'
                : step.id.includes('pool')
                  ? 'DOTTI'
                  : 'SIGNAL';
    add(
      npc,
      step.why,
      'Listen to why this operation matters, then continue.',
      step.why,
      () => true,
      step.device,
    );
    if (d) {
      add(
        'SIGNAL',
        `First select ${d.id}. Its Device Inspector is the window for examining this one device. Selecting it does not change its settings.`,
        `Click the 3D device labeled ${d.id}.`,
        `You selected ${d.id}; its inspector is open.`,
        (s) =>
          s.selected === d.id &&
          useWindows.getState().items.some((w) => w.kind === 'device' && w.deviceId === d.id && !w.minimized),
        d.id,
      );
    }
    if (step.id.includes(':cable:')) {
      const cable = gold.cables.find(
        (c) =>
          !!c.a && !!c.b && step.id === `${level}:${c.a.device}:cable:${c.a.port}:${c.b.device}:${c.b.port}`,
      )!;
      for (const end of [cable.a!, cable.b!])
        add(
          'SIGNAL',
          `We attach one plug at a time. ${end.port} is the Ethernet socket on ${end.device}. A link needs both plugs and enabled interfaces.`,
          `Open Cable Inventory and take a cable if you are not holding one. Click ${end.device}, then Attach connector at ${end.port}. Use the other end of this same cable for its partner.`,
          `${end.device} ${end.port} has a connector attached.`,
          (s) =>
            s.network.cables.some((c) =>
              [c.a, c.b].some((e) => e?.device === end.device && e.port === end.port),
            ),
          end.device,
        );
      add(
        'SIGNAL',
        'Both plugs are attached. Now check the whole physical link, not only the existence of a plug.',
        step.action,
        step.expected,
        (s) => step.valid(s.network),
        step.device,
      );
    } else if (step.id.endsWith(':identity') && d) {
      add(
        'SIGNAL',
        'The Terminal tab is the console: a text interface for sending instructions to this simulated device. The > prompt is user EXEC. enable enters privileged EXEC (#); configure terminal enters global configuration ((config)#).',
        'Select Terminal inside Device Inspector. Read the prompt.',
        'The terminal is visible and ready for commands.',
        (s) => s.events.includes(`terminal-open:${d.id}`),
        d.id,
      );
      const commands = [
        ['enable', 'Enable gives access to privileged inspection and administrative commands.'],
        ['configure terminal', 'Configuration mode accepts changes to device settings.'],
        [
          `hostname ${d.hostname}`,
          'A hostname is the readable name shown in the prompt; it is not an IP address.',
        ],
        ...(d.secret
          ? [
              [
                `enable secret ${d.secret}`,
                'An enable secret protects privileged access. This is a classroom example, not a recommended production secret.',
              ],
            ]
          : []),
        ...(d.ssh
          ? [
              [
                'ip ssh version 2',
                'SSH version 2 is the protected management protocol selected for this device.',
              ],
            ]
          : []),
        ['end', 'end returns from configuration to privileged EXEC.'],
      ];
      for (const [cmd, meaning] of commands)
        add(
          'SIGNAL',
          meaning,
          `In ${d.id} Terminal type ${cmd}, then click Execute. Execute this command on its own.`,
          `The console accepted ${cmd}. Inspect the updated prompt and configuration.`,
          (s) =>
            !!s.console[d.id]?.log.some(
              (entry, i, log) => entry === `> ${cmd}` && !log[i + 1]?.startsWith('%'),
            ) &&
            (cmd.startsWith('hostname ')
              ? s.network.devices.find((x) => x.id === d.id)?.hostname === d.hostname
              : cmd.startsWith('enable secret ')
                ? s.network.devices.find((x) => x.id === d.id)?.secret === d.secret
                : true),
          d.id,
        );
    } else if (step.id.includes(':port:') && d) {
      const p = gold.devices
          .find((x) => x.id === d.id)!
          .ports.find((p) => step.id.endsWith(`:port:${p.id}`))!,
        old = initial.devices.find((x) => x.id === d.id)?.ports.find((x) => x.id === p.id);
      if (p.parent)
        add(
          'SIGNAL',
          'A subinterface is a logical interface carried on one physical router port. Its dot1Q setting identifies the VLAN it serves.',
          `Click ${d.id} → Terminal. Execute enable, configure terminal, interface ${p.id}, encapsulation dot1Q ${p.vlan}, end, separately.`,
          `${p.id} exists and belongs to VLAN ${p.vlan}.`,
          (s) =>
            !!s.network.devices
              .find((x) => x.id === d.id)
              ?.ports.some((x) => x.id === p.id && x.vlan === p.vlan),
          d.id,
        );
      for (const key of [
        'ip',
        'mask',
        'ipv6',
        'prefix6',
        'enabled',
        'mode',
        'vlan',
        'allowed',
        'native',
        'helper',
        'channel',
        'secure',
      ] as const) {
        if (d.id === leasedClient && ['ip', 'mask', 'gateway', 'dns'].includes(key)) continue;
        if (JSON.stringify(p[key]) === JSON.stringify(old?.[key])) continue;
        const meanings: Record<string, string> = {
          ip: 'An IPv4 address identifies an interface. The mask determines which destinations are local.',
          mask: 'The subnet mask marks network bits with 1 and host bits with 0.',
          ipv6: 'IPv6 uses 128-bit interface addresses, separate from IPv4.',
          prefix6: 'The IPv6 prefix length counts the network bits.',
          enabled: 'An administratively disabled interface cannot carry traffic.',
          mode: 'An access port carries its VLAN; a trunk carries permitted VLANs.',
          vlan: 'VLAN membership controls the Layer 2 broadcast domain.',
          allowed: 'A trunk forwards only VLANs in its allowed list.',
          native: 'The native VLAN handles untagged traffic on the trunk.',
          helper: 'A helper forwards DHCP requests toward the specified server.',
          channel: 'Matching channel groups form the simplified link bundle.',
          secure: 'The permitted source MAC restricts which client may send here.',
        };
        add(
          'SIGNAL',
          meanings[key],
          `Click ${d.id} → config → expand ${p.id}. Set ${key} to ${JSON.stringify(p[key])}. Click Apply interface settings. Leave unrelated fields as instructed in earlier steps.`,
          `The ${p.id} ${key} setting now matches ${JSON.stringify(p[key])}.`,
          (s) =>
            JSON.stringify(
              s.network.devices.find((x) => x.id === d.id)?.ports.find((x) => x.id === p.id)?.[key],
            ) === JSON.stringify(p[key]),
          d.id,
        );
      }
    } else if (
      d &&
      (step.id.includes(':route:') || step.id.includes(':route6:') || step.id.endsWith(':pool'))
    ) {
      const commands: string[] = ['enable', 'configure terminal'];
      if (step.id.endsWith(':pool') && d.pool) {
        const p = d.pool;
        commands.push(
          ...p.excluded.map((ip) => `ip dhcp excluded-address ${ip}`),
          'ip dhcp pool NETVRSE',
          `network ${p.network} ${p.mask}`,
          `default-router ${p.gateway}`,
          `dns-server ${p.dns}`,
          'end',
          'show ip dhcp pool',
        );
      } else if (step.id.includes(':route6:')) {
        const r = d.routes6.find((r) => step.id.endsWith(`:route6:${r.network}`))!;
        commands.push(`ipv6 route ${r.network}/${r.mask} ${r.via}`, 'end', 'show ipv6 route');
      } else {
        const r = d.routes.find((r) => step.id.endsWith(`:route:${r.network}`))!;
        commands.push(`ip route ${r.network} ${r.mask} ${r.via}`, 'end', 'show ip route');
      }
      for (const command of commands) {
        const meaning =
          command.startsWith('ip route') || command.startsWith('ipv6 route')
            ? 'This route names the destination prefix and its next hop; it does not change the destination host address.'
            : command.startsWith('network ')
              ? 'The pool network and mask identify the subnet from which the server may allocate leases.'
              : command.startsWith('default-router ')
                ? 'This is the gateway supplied to clients, not the server’s own address.'
                : command.startsWith('dns-server ')
                  ? 'Clients receive this DNS resolver address with their lease.'
                  : command.includes('excluded-address')
                    ? 'An excluded address is reserved and must not be leased to a client.'
                    : command.includes('dhcp pool')
                      ? 'This command opens the DHCP pool configuration area.'
                      : command.startsWith('show ')
                        ? 'This inspection command reads the actual configuration without changing it.'
                        : command === 'enable'
                          ? 'Enter privileged EXEC; you already learned this console operation.'
                          : command === 'end'
                            ? 'Return from configuration to privileged EXEC.'
                            : 'Enter global configuration so the next setting is accepted.';
        add(
          'SIGNAL',
          meaning,
          `Click ${d.id} → Terminal. Execute ${command} as one command.`,
          `${d.id} accepted ${command}; inspect the console output.`,
          (s) =>
            !!s.console[d.id]?.log.some(
              (entry, i, log) => entry === `> ${command}` && !log[i + 1]?.startsWith('%'),
            ),
          d.id,
        );
      }
      add(
        'SIGNAL',
        'Now verify the settings, rather than relying only on the command history.',
        step.expected,
        step.expected,
        (s) => step.valid(s.network),
        d.id,
      );
    } else add('SIGNAL', step.why, step.action, step.expected, (s) => step.valid(s.network), step.device);
  }
  if (['L08', 'L11', 'L12'].includes(level)) {
    const client = level === 'L08' ? 'PC-01' : 'B-01';
    add(
      'DOTTI',
      'DHCP lends an unused address and provides a mask, gateway and DNS server. We must configure the server and its path first. The offered address may vary; a valid lease matters, not a memorized final octet.',
      `Click ${client} → Terminal. Execute ipconfig /renew, then ipconfig /all. Inspect the lease and supplied settings.`,
      'The real DHCP server has recorded this client’s lease.',
      (s) => {
        const d = s.network.devices.find((d) => d.id === client);
        return (
          !!d &&
          s.network.devices.some(
            (server) =>
              !!server.pool?.leases[d.mac] && d.ports.some((p) => p.ip === server.pool?.leases[d.mac]),
          )
        );
      },
      client,
    );
  }
  for (const w of gold.wireless || [])
    add(
      'SIGNAL',
      'The wireless client must associate with the same SSID and security key as its router. Merely naming the router’s network does not connect the client.',
      `Click ${w.client} → services. Enter SSID ${w.ssid} and security key ${w.password}; click Associate client. The router ${w.router} must already use these same settings.`,
      'The live wireless association matches the authorized router and credentials.',
      (s) =>
        !!s.network.wireless?.some(
          (x) =>
            x.client === w.client && x.router === w.router && x.ssid === w.ssid && x.password === w.password,
        ),
      w.client,
    );
  const packetClients = gold.devices.filter((d) => d.kind === 'pc' && d.ports.some((p) => p.ip));
  if (packetClients.length >= 2) {
    const packetSource = packetClients[0],
      packetTarget = packetClients[1],
      packetIP = packetTarget.ports.find((p) => p.ip)!.ip,
      osiBridge =
        'OSI bridge: OSI Application, Presentation and Session are grouped into the TCP/IP Application layer; OSI Transport maps to TCP/IP Transport; OSI Network maps to Internet; OSI Data Link maps to Network access; OSI Physical maps to Physical. We use the practical TCP/IP names for the simulator and keep the OSI names as a learning map.',
      packetFocus: Record<string, string> = {
        L01: 'A PDU is the simulator’s inspectable unit of network data. We will watch an ICMP message become an IP packet and an Ethernet frame on the local link.',
        L02: 'This journey makes MAC learning visible. The end-to-end IP addresses stay the same while the switch forwards the local Ethernet frame toward the learned port.',
        L03: 'This is the important router boundary: the destination IP stays the same, but the router removes the incoming Ethernet frame and creates a new outgoing frame for the next link.',
        L04: 'IPv6 uses a different address family and ICMPv6 message types. Compare the 128-bit IPv6 addresses with the local frame on each link.',
        L05: 'The PDU panel is an ICMP/IP journey, not a TCP session. A successful ping proves an IP path; it does not prove DNS, HTTP or a TCP application is working.',
        L06: 'Use the packet journey as evidence: identify the last successful hop, then separate a physical, IP, service or return-path hypothesis.',
        L07: 'Inspect the wire tag. A trunk frame can carry an 802.1Q VLAN tag, while the end-to-end IP packet still targets the same destination.',
        L08: 'Compare the selected path with the redundant topology. The packet journey shows the path that is currently usable; it does not replace STP or EtherChannel checks.',
        L09: 'A packet journey can show an IP path, but wireless association and port security decide whether the endpoint is admitted before that path exists.',
        L10: 'Watch each router choose a next hop. Every routed hop creates a new local Ethernet frame while the end-to-end IP destination remains unchanged.',
        L11: 'Use the PDU journey for IP evidence, then test DHCP and DNS separately. A packet path alone cannot prove that a lease or name record is correct.',
        L12: 'For integrated troubleshooting, follow the packet until the first failed event, record that evidence, repair one fault, then replay the journey to verify the change.',
      };
    add(
      'SIGNAL',
      `${packetFocus[level] || 'We will use the packet simulator to observe how data moves through this level’s topology.'}\n\n${osiBridge}`,
      'Open Tool Tablet → Send PDU / Simulation. This is the packet-reading laboratory for the next three actions.',
      'The PDU window is open. Read the source, destination and event timeline before sending anything.',
      (s) => s.events.includes('pdu'),
      packetSource.id,
    );
    add(
      'SIGNAL',
      `Choose ${packetSource.id} as the source and ${packetIP} as the destination. Send PDU. An ICMP echo request is carried directly inside IP; this simulator intentionally shows no TCP or UDP header for ping.`,
      `In the PDU window select source ${packetSource.id}, enter destination ${packetIP}, then click Send PDU.`,
      'The simulator created an ICMP request and its return record from the live topology.',
      (s) => s.events.includes(`pdu-sent:${level}`),
      packetSource.id,
    );
    add(
      'KORI',
      'Now read the journey one event at a time. At a switch, the local Ethernet frame is forwarded. At a router, the old frame is removed and a new local frame is created; the end-to-end IP addresses remain the same.',
      'Pause the PDU if needed. Click Next event through the request and reply until the final event, then open one hop with Inspect device. Compare IP addresses, MAC addresses, medium and VLAN tag.',
      'You inspected the complete request and reply journey. You can explain the data name at each layer and identify where a router re-encapsulates it.',
      (s) => s.events.includes(`pdu-complete:${level}`),
      packetSource.id,
    );
  }
  const communication = gold.devices
    .filter((d) => d.kind === 'pc')
    .flatMap((a) =>
      gold.devices
        .filter((b) => b.kind === 'pc' && b.id !== a.id && b.ports.some((p) => p.ip))
        .map(
          (b) =>
            `Click ${a.id} → Terminal. Execute ping ${b.ports.find((p) => p.ip)!.ip}, then tracert ${b.ports.find((p) => p.ip)!.ip}. Look for a reply and inspect the shown path.`,
        ),
    )
    .join('\n');
  const leased = level === 'L08' ? 'PC-01' : ['L11', 'L12'].includes(level) ? 'B-01' : '';
  for (const source of gold.devices.filter((d) => d.kind === 'pc'))
    for (const target of gold.devices.filter(
      (d) => d.kind === 'pc' && d.id !== source.id && d.id !== leased,
    )) {
      const address = target.ports.find((p) => p.ip)?.ip;
      if (!address || !ping(gold, source.id, address, false).ok) continue;
      for (const command of [`ping ${address}`, `tracert ${address}`])
        add(
          command.startsWith('ping') ? 'SIGNAL' : 'KORI',
          command.startsWith('ping')
            ? 'A cable light proves a physical link, not message delivery. Ping sends an ICMP echo request and requires a reply. This uses IP directly; it is not a TCP web session.'
            : 'Tracert shows the simulated forwarding path. Compare its devices with the topology. A switch forwards a frame; a router processes the destination IP and creates a new local-link frame.',
          `Click ${source.id} → Terminal. Execute ${command} as one command. Read the output before continuing.`,
          `The ${command} test returned a reply through the current network.`,
          (s) => {
            const log = s.console[source.id]?.log || [];
            return (
              ping(s.network, source.id, address, false).ok &&
              log.some((entry, i) => entry === `> ${command}` && log[i + 1]?.includes('Reply from'))
            );
          },
          source.id,
        );
    }
  for (const c of checks(level, gold, [], ''))
    add(
      'SIGNAL',
      `We must verify the actual result: ${c.label}. Configuration alone is not enough. Use the current objective’s Direct hint if you need its precise diagnostic actions.`,
      c.id === 'report'
        ? 'Open Work Order Board → Incident report. Write five separate lines describing your actual work: Symptom (what failed); Hypothesis (the suspected cause); Test (the diagnostic and its observed output); Change (the setting you repaired); Verification (the successful follow-up test). Use your results, then check the objective.'
        : c.id === 'dns' || c.id === 'web' || c.id === 'service'
          ? `Use a PC → diagnostics. In the web/hostname field enter archive.netvrse.test and use its web test. Verify the name resolves to the archive server and HTTP 200 is returned.\n${communication}`
          : c.id === 'mac'
            ? `Click PC-01 → Terminal and execute ping ${gold.devices.find((d) => d.id === 'PC-02')?.ports[0].ip}. From PC-02 ping ${gold.devices.find((d) => d.id === 'PC-01')?.ports[0].ip}. Click SW-01 → Terminal and execute show mac address-table. Observe the source MAC locations learned from the traffic.`
            : `Verify ${c.label}.\n${communication || 'Inspect the configured settings and the current work-order check.'}`,
      `${c.label}: the actual simulator validator passes.`,
      (s) => !!checks(level, s.network, s.events, s.report).find((x) => x.id === c.id)?.pass,
    );
  add(
    'SIGNAL',
    'You have performed the guided configuration and verified its results. Next is a fresh, broken work order. Your guided configuration will not be carried into the scored attempt.',
    'Finish this conversation to unlock NOW YOUR TURN.',
    'The guided lesson is complete; you may begin DIY.',
    () => true,
  );
  const explained = explainLines(lines, level);
  cache.set(level, explained);
  return explained;
}
export function currentTeaching(s: Game) {
  if (s.flags.includes(teachingCompletionFlag(s.level))) return undefined;
  return teachingLines(s.level).find((l) => !s.events.includes(l.id));
}
export function advanceTeaching(s: Game): boolean {
  const line = currentTeaching(s);
  if (!line) return true;
  if (!line.valid(s)) return false;
  s.event(line.id);
  s.persist();
  return !currentTeaching({ ...s, events: [...s.events, line.id] });
}

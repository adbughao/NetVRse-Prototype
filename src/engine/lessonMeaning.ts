import { makeScenario } from './scenarios';
export interface LessonMeaning {
  name: string;
  level: string;
  definition: string;
  meaning: string;
  why: string;
  requires: string[];
}
const lesson = (
  name: string,
  level: string,
  definition: string,
  meaning: string,
  why: string,
  requires: string[] = [],
): LessonMeaning => ({ name, level, definition, meaning, why, requires });
export const meanings: Record<string, LessonMeaning> = {
  tools: lesson(
    'Game tools and evidence',
    'L00',
    'A tool window exposes one part of the simulation; a work order lists the result we must achieve.',
    'Opening, selecting, moving or rereading does not configure a device. A green check appears only when the required device state or successful action is verified.',
    'Inspect first so that you change the intended device and can compare the result with the goal.',
  ),
  ethernet: lesson(
    'Devices, Ethernet and physical links',
    'L00',
    'A PC is an endpoint that creates and receives data. A switch joins local wired devices. Ethernet carries local messages called frames; a port is the socket for a cable.',
    'A cable joins two physical ports. Taking a cable holds a connector; attaching both ends creates a possible path. Both ports must still be working and enabled.',
    'Without a physical path, a frame cannot reach the next wired device. Inspect both endpoints and LINK UP rather than judging one plug.',
  ),
  console: lesson(
    'Terminal and Command Generator',
    'L00',
    'A CLI is a command-line interface: a text window where you give a device an instruction. The Generator prepares the same command from a keyword and parameter values.',
    'Copy only fills the input. Execute submits that command. A parameter is the value after a keyword, such as the name after hostname or destination address after ping.',
    'Use either input method to make an intentional change; inspect the prompt and output to confirm that the device accepted it.',
    ['tools'],
  ),
  modes: lesson(
    'IOS command modes',
    'L01',
    'User EXEC (>) offers basic checks; privileged EXEC (#) offers administrative inspection; global configuration ((config)#) accepts device-wide settings.',
    'enable enters privileged EXEC; configure terminal enters global configuration. interface selects one port; end returns to #. These modes are not interchangeable.',
    'Mode boundaries prevent a setting from being applied in the wrong place. Check the prompt before each command.',
    ['console'],
  ),
  identity: lesson(
    'Hostname and administrative secret',
    'L01',
    'A hostname is a readable device name. An enable secret is a password setting protecting privileged administrative access on a real IOS device.',
    'hostname NAME sets the name parameter. enable secret PASSWORD sets the secret parameter. These do not assign an IP address. The prototype stores the secret but does not prompt for it on enable.',
    'A clear name prevents configuring the wrong device; access protection limits who can change its settings.',
    ['modes'],
  ),
  save: lesson(
    'Active settings and saved settings',
    'L01',
    'Running configuration is the active device setup; startup configuration is its saved copy for the next startup.',
    'copy running-config startup-config names the source first and destination second. It saves device settings; Save checkpoint saves the game. This prototype tracks saved state without a hardware reboot.',
    'Save after configuration changes so the intended settings are retained; then inspect show startup-config.',
    ['modes'],
  ),
  ipv4: lesson(
    'IPv4 address and subnet mask',
    'L01',
    'An IPv4 address identifies an interface using four decimal octets. A subnet mask separates the network portion from the host portion.',
    'Hosts compare their network portions to decide whether a destination is local. Different host addresses in the same subnet can communicate locally through a switch.',
    'Correct addressing prevents duplicate identities and incorrect local/remote decisions; read the address and mask before testing.',
    ['ethernet'],
  ),
  interfaces: lesson(
    'Interface settings and administrative state',
    'L01',
    'An interface is a device connection, physical or logical, with its own settings.',
    'Enabled allows the interface to operate; disabled shuts it administratively. Its address and operating state belong to the selected connection, not every port at once.',
    'Select the exact port before applying a change, so traffic uses the intended connection and unrelated interfaces are preserved.',
    ['ethernet', 'ipv4'],
  ),
  diagnostics: lesson(
    'Ping and path inspection',
    'L01',
    'Ping sends an ICMP echo request and expects a reply. A trace shows the path taken toward a destination.',
    'The destination parameter is the remote address. ICMP runs directly over IP, without TCP or UDP. The simulator trace includes switches; real traceroute primarily exposes routed hops.',
    'A link light proves a physical link, not end-to-end delivery. Test both request and return paths and inspect actual output.',
    ['ipv4'],
  ),
  binary: lesson(
    'Decimal, binary and hexadecimal',
    'L02',
    'Decimal uses ten digits; binary uses 0 and 1; hexadecimal uses 0–9 and A–F. Each position represents a power of the base.',
    'In an octet the binary weights are 128, 64, 32, 16, 8, 4, 2, 1. Enabled weights add to the decimal value; four bits form one hexadecimal digit.',
    'Bit place values explain masks and prefixes instead of requiring you to memorize dotted numbers.',
    ['ipv4'],
  ),
  switching: lesson(
    'MAC learning and Ethernet switching',
    'L01',
    'A MAC address identifies a local-link interface. A switch learns which port leads toward a source MAC address by observing arriving frames.',
    'The switch looks up the destination MAC. Known destinations use their learned port; unknown destinations are sent to the other eligible ports in the same local group.',
    'Generate traffic and inspect the MAC table to understand forwarding; simply naming a switch does not teach it endpoint locations.',
    ['ethernet'],
  ),
  layers: lesson(
    'Encapsulation and decapsulation',
    'L02',
    'Encapsulation adds addressing and control information around application data; decapsulation processes and removes it at the receiver.',
    'Application data is carried by the relevant transport protocol, inside an IP packet, inside a local-link frame, then transmitted as signals. ICMP diagnostics are carried directly by IP.',
    'The layers distinguish a local Ethernet delivery problem from an IP-routing or application-service problem.',
    ['ethernet', 'ipv4'],
  ),
  gateway: lesson(
    'Gateway, ARP and routed forwarding',
    'L03',
    'A gateway is a router interface on the host’s local network. ARP discovers the MAC address of an IPv4 neighbor on that link.',
    'A remote packet keeps its remote destination IP while the local frame is addressed to the gateway. Each router removes the incoming frame and creates another on its outgoing link.',
    'A host needs the correct local gateway to leave its subnet; each router also needs a path for the reply.',
    ['ipv4', 'switching'],
  ),
  subnetting: lesson(
    'Subnetting and VLSM',
    'L04',
    'Subnetting divides an address block into smaller networks. VLSM uses different subnet sizes according to host requirements.',
    'A /p prefix leaves 32−p IPv4 host bits. The block size is 2^(32−p), normally with two reserved addresses: the network address identifies the block and the broadcast address reaches the IPv4 subnet. Choose the smallest sufficient aligned, non-overlapping block.',
    'Correct allocation gives every group enough usable addresses without overlaps or unnecessary waste.',
    ['binary', 'ipv4'],
  ),
  ipv6: lesson(
    'IPv6 addressing and routes',
    'L04',
    'IPv6 addresses are 128 bits, written in hexadecimal groups, with a prefix length counting network bits. IPv6 has no broadcast address.',
    'IPv6 Neighbor Discovery finds local neighbors and their link-layer addresses instead of using IPv4 ARP. IPv6 prefixes and routes are separate from IPv4; configuring one family does not configure the other.',
    'Use IPv6 addressing and return routes to verify IPv6 communication independently of an apparently working IPv4 path.',
    ['binary', 'gateway'],
  ),
  transport: lesson(
    'TCP, UDP and applications',
    'L05',
    'TCP provides an ordered reliable byte stream. UDP sends datagrams without TCP’s delivery and ordering service. Applications use these transport services as appropriate.',
    'An IP reply, a DNS response and an HTTP response are different observations. This prototype illustrates transport behavior rather than implementing a complete TCP stack.',
    'Test the service the user needs, not only ping; an application may be disabled even when IP communication works.',
    ['layers'],
  ),
  dns: lesson(
    'DNS name resolution',
    'L03',
    'DNS translates a readable name into an address. A DNS A record maps a name to an IPv4 address.',
    'The client contacts its configured DNS server; the record must point to the actual destination. The DNS server field and default gateway field have different purposes.',
    'Correct name resolution allows a user to find the intended server by name; it cannot repair a disconnected cable or missing route.',
    ['ipv4'],
  ),
  http: lesson(
    'HTTP service',
    'L05',
    'HTTP is the application protocol used here to request archive content from the server.',
    'HTTP service enabled allows the simulated server to answer a web request. HTTP 200 is the successful application result; ping alone cannot prove it.',
    'Verify the archive application after checking its IP path and DNS record, so a service fault is not mistaken for a routing fault.',
    ['dns', 'transport'],
  ),
  ssh: lesson(
    'SSH management',
    'L05',
    'SSH is a protocol that protects remote administrative sessions using encryption.',
    'ip ssh version 2 selects SSH version 2 in this simplified device model. It does not configure a complete real-world SSH deployment or create an operating-system account.',
    'Protected management reduces exposure of administrative traffic. Verify the simulator’s SSH setting and save it separately.',
    ['modes'],
  ),
  troubleshooting: lesson(
    'Evidence-based troubleshooting',
    'L06',
    'A symptom is an observed failure; a hypothesis is a testable possible cause. A repair changes a setting supported by evidence.',
    'Record symptom, hypothesis, test, change and verification. Several faults may coexist, so a successful command does not prove the whole network is healthy.',
    'Testing after each repair shows which change affected the result and produces an incident report another person can follow.',
    ['diagnostics'],
  ),
  vlan: lesson(
    'VLANs, access ports and trunks',
    'L07',
    'A VLAN is a separate Layer 2 broadcast domain. An access port normally belongs to one VLAN; a trunk carries multiple permitted VLANs.',
    'The allowed list filters VLANs on a trunk. The native VLAN handles untagged traffic. A router subinterface is a logical interface on a physical port; dot1Q identifies its tagged VLAN.',
    'Preserve departmental separation while allowing authorized inter-VLAN traffic through its router gateways; a cable cannot override VLAN policy.',
    ['switching', 'gateway'],
  ),
  redundancy: lesson(
    'Redundancy and EtherChannel',
    'L08',
    'Redundancy provides alternate paths. STP prevents Ethernet loops; EtherChannel groups compatible physical links into a logical bundle.',
    'Both bundle members need matching trunk and channel settings. The prototype models a simplified bundle; STP and HSRP failover are conceptual illustrations rather than full protocol emulations.',
    'Additional links must improve availability without creating forwarding loops or incompatible bundle members.',
    ['vlan'],
  ),
  dhcp: lesson(
    'DHCP allocation and leases',
    'L08',
    'DHCP lends a client an unused address for a lease and supplies its mask, gateway and DNS server.',
    'A pool names the client subnet and supplied values. Excluded addresses are reserved. Renew requests an actual lease; it does not invent a server or repair a broken path.',
    'Automatic allocation avoids manual per-client settings and duplicate leases. Verify the lease and its gateway after the server and path work.',
    ['ipv4', 'gateway', 'dns'],
  ),
  security: lesson(
    'Port security',
    'L09',
    'Port security restricts which source MAC addresses a switch port accepts.',
    'The secure MAC setting must match the authorized client on that access port. This is a Layer 2 admission rule, not encryption.',
    'Allow the intended workstation while rejecting an unauthorized source; verify real reachability after changing the rule.',
    ['switching', 'vlan'],
  ),
  wireless: lesson(
    'Wireless network association',
    'L09',
    'An SSID is a wireless network name. Association joins a client to that network using the required credentials.',
    'The router and client need the same authorized SSID and security key. This prototype models association and reachability, not radio propagation or a full authentication exchange.',
    'A configured wireless router is insufficient until the client joins it; test wired and wireless paths separately.',
    ['ipv4', 'security'],
  ),
  routing: lesson(
    'Static routes and next hops',
    'L10',
    'A static route is an administrator-supplied rule for reaching a destination network through a next hop.',
    'ip route takes destination network, subnet mask and next-hop parameters. The next hop is an adjacent router, not the final host. Longest-prefix matching selects the most specific route; a default route covers remaining destinations.',
    'Routers must know how to reach remote networks, and replies need routes too. Inspect the route table and test both directions.',
    ['gateway', 'subnetting'],
  ),
  relay: lesson(
    'DHCP relay',
    'L11',
    'A DHCP relay forwards client requests from a subnet that does not contain the DHCP server.',
    'An interface helper address identifies the remote server. The server pool must describe the client subnet, and both request and return paths must work.',
    'Routers do not simply forward a local client broadcast across every network; a relay provides the intended server path.',
    ['dhcp', 'routing'],
  ),
  hsrp: lesson(
    'HSRP gateway redundancy',
    'L08',
    'HSRP is a first-hop redundancy protocol in which routers share a virtual gateway address.',
    'Clients use the shared gateway; an active router forwards traffic and a standby can take over. The prototype illustrates this idea rather than running a full HSRP protocol.',
    'Gateway failover can keep hosts connected when one gateway router fails; it is different from combining switch links.',
    ['gateway'],
  ),
  slaac: lesson(
    'SLAAC IPv6 self-configuration',
    'L08',
    'SLAAC lets an IPv6 host form an address using a prefix advertised by a router.',
    'Router Advertisements announce a prefix and default-router information. This differs from a DHCPv4 lease. Here SLAAC is a conceptual illustration, not a complete live exchange.',
    'Hosts can obtain IPv6 connectivity without manually entering every address; verify the prefix and gateway rather than confusing it with DHCPv4.',
    ['ipv6'],
  ),
};
export const introductionTopics = (level: string) =>
  Object.keys(meanings).filter((id) => meanings[id].level === level);
export const formatMeaning = (ids: string[]) =>
  [...new Set(ids)]
    .map((id) => {
      const m = meanings[id];
      return `SIGNAL — ${m.name}\nDefinition: ${m.definition}\nMeaning: ${m.meaning}\nWhy we do it: ${m.why}`;
    })
    .join('\n\n');

/**
 * A level gives a full definition/meaning/why card only for concepts first
 * introduced there. Earlier skills remain visible as a concise prerequisite
 * reminder; their detailed card is available from Earlier Skills instead of
 * being re-taught word-for-word in every later demonstration.
 */
export const formatMeaningForLevel = (ids: string[], level: string) =>
  [...new Set(ids)]
    .map((id) => {
      const m = meanings[id];
      if (!m) return '';
      if (m.level === level)
        return `SIGNAL — ${m.name}\nDefinition: ${m.definition}\nMeaning: ${m.meaning}\nWhy we do it: ${m.why}`;
      return `SIGNAL — Earlier skill: ${m.name}\nYou first learned this in ${m.level}. This level uses it as a prerequisite, so watch the exact current device, value and result; its full beginner lesson is available under Review earlier skills.`;
    })
    .filter(Boolean)
    .join('\n\n');

export function operationTopics(action: string, level: string): string[] {
  let text = action.toLowerCase();
  // Bulk interface demos must explain the fields they actually change, rather than
  // claiming every interface action is about VLANs.
  const portMatch = action.match(/^Configure (\S+) \/ (\S+) using the device interface editor/);
  if (portMatch) {
    const before = makeScenario(level)
      .devices.find((d) => d.id === portMatch[1])
      ?.ports.find((p) => p.id === portMatch[2]);
    const after = makeScenario(level, true)
      .devices.find((d) => d.id === portMatch[1])
      ?.ports.find((p) => p.id === portMatch[2]);
    if (after)
      text +=
        ' ' +
        Object.keys(after)
          .filter(
            (k) =>
              JSON.stringify(after[k as keyof typeof after]) !==
              JSON.stringify(before?.[k as keyof typeof before]),
          )
          .join(' ');
  }
  const ids: string[] = [];
  const add = (id: string, match: RegExp) => {
    if (match.test(text)) ids.push(id);
  };
  add('console', /console|terminal|generator|parameter|execute|command/);
  add('identity', /hostname\s+\S|enable secret|identity|protection/);
  add('save', /startup|running-config|save.*configuration/);
  add(
    'modes',
    /\benable\b|configure terminal|execute end|select end in|copy end to|execute .+: end$|prompt|global configuration|privileged|user exec/,
  );
  add('interfaces', /\binterface\b|\benabled\b|administrative/);
  add('ethernet', /cable|connector|socket|attach|detach|link up|physical|reconnect/);
  add('switching', /mac address-table|mac learning|learned.*mac|switch.*learn/);
  add('binary', /binary|hexadecimal|decimal|place value/);
  add('layers', /encapsulation|decapsulation|network journey|frame.*packet|layers/);
  add('subnetting', /subnet|vlsm|allocation|aligned|overlapping/);
  add('ipv6', /ipv6|prefix6|neighbor discovery/);
  add('ipv4', /ipv4|\bip\b|\bmask\b|address|network configuration|host settings/);
  add('gateway', /gateway|\barp\b/);
  add('vlan', /vlan|trunk|dot1q|subinterface|\ballowed\b|\bnative\b|\bmode\b/);
  add('hsrp', /hsrp/);
  add('slaac', /slaac|router advertisement/);
  add('redundancy', /channel|bundle|stp|hsrp|redundan/);
  add('dhcp', /dhcp|pool|lease|renew|excluded|default-router|dns-server/);
  add('relay', /relay|\bhelper\b/);
  add('security', /secure|port security/);
  add('wireless', /wireless|ssid|security key|password settings|associate/);
  add('routing', /ip route|static route|return route|routing table|next hop/);
  add('dns', /\bdns\b|record name|a record|records settings|nslookup|resolve/);
  add('http', /http|web test|web\/hostname|local browser|archive service/);
  add('transport', /\btcp\b|\budp\b|transport/);
  add('ssh', /\bssh\b/);
  add('diagnostics', /\bping\b|tracert|traceroute|deliver.*message|diagnostic.*result/);
  add('troubleshooting', /diagnose|symptom|hypothesis|incident report|record the demonstrated|troubleshoot/);
  return ids.length ? [...new Set(ids)] : ['tools'];
}
export function explainOperation(action: string, level: string) {
  const topics = operationTopics(action, level);
  let specific = '';
  if (/^Copy .+ to .+ terminal/.test(action))
    specific =
      'This action copies the prepared command into the input; it does not execute it. Read it before Execute.\n\n';
  if (/^Select .+ in .+ Command Generator/.test(action))
    specific =
      'This action selects a command template and parameter values; it does not change the network yet.\n\n';
  return specific + commandParameters(action) + formatMeaningForLevel(topics, level);
}
export function commandParameters(action: string) {
  const route = action.match(/\bip route (\S+) (\S+) (\S+)/i);
  if (route)
    return `In this command, ${route[1]} is the destination network, ${route[2]} is its mask, and ${route[3]} is the adjacent next-hop router. These values are used to choose a path, not to rename a host.\n\n`;
  const v6 = action.match(/\bipv6 route (\S+) (\S+)/i);
  if (v6)
    return `In this command, ${v6[1]} is the IPv6 destination prefix and ${v6[2]} is the IPv6 next hop. The reply needs its own route.\n\n`;
  const name = action.match(/\bhostname ([\w-]+)/i);
  if (name && !['command', 'in', 'reads'].includes(name[1].toLowerCase()))
    return `Here ${name[1]} is the hostname parameter: the device name to assign. The keyword hostname stays the same; the value after it is the name.\n\n`;
  const secret = action.match(/\benable secret ([\w-]+)/i);
  if (secret)
    return `Here ${secret[1]} is the secret parameter: the password value to store for privileged access. It is not another command keyword.\n\n`;
  const destination = action.match(/\b(?:ping|tracert) ([0-9a-f:.]+)/i);
  if (destination)
    return `Here ${destination[1]} is the destination parameter: the remote address to test, not an address to assign to this device.\n\n`;
  return '';
}
export const earlierTopics = (level: string) =>
  Object.keys(meanings).filter((id) => meanings[id].level < level);
export function curriculumIssues() {
  return Object.entries(meanings).flatMap(([id, m]) =>
    m.requires
      .filter((p) => !meanings[p] || meanings[p].level > m.level)
      .map((p) => `${id} uses ${p} before its introduction`),
  );
}

import { useState } from 'react';
import { useGame } from '../store';
const concepts: Record<string, [string, string, string]> = {
  L00: [
    'A network is a group of connected devices. A PC runs applications; a switch joins local Ethernet links; a router joins IP networks; a server provides a service.',
    'A port is a socket, a cable is a physical connection, and data is information represented by bits. A bit is 0 or 1; eight bits form a byte.',
    'Use the device labels to inspect equipment. Open Tool Tablet to find your tools. Practice on the training cube and cable before configuring anything.',
  ],
  L01: [
    'Think of a switch as a mailroom: it learns where Ethernet source MAC addresses are located. It forwards using the destination MAC within a VLAN. It does not read your message like a person.',
    'Encapsulation adds protocol information around data. Ethernet frames carry IP packets; IP can carry ICMP directly or transport protocols such as TCP and UDP. The OSI model describes seven layers; TCP/IP groups application, transport, internet and link functions.',
    'Open Network Journey to step through an ICMP exchange. Connect both computers first; a failed request is explained rather than shown as a successful delivery.',
  ],
  L02: [
    'Decimal uses ten digits; binary uses two. Each binary position has twice the value of the position to its right. Hexadecimal uses sixteen digits, 0–9 and A–F. Four bits represent one hex digit.',
    'An IPv4 address has four 8-bit octets. A subnet mask marks network bits with 1 and host bits with 0. /26 means 26 network bits: 255.255.255.192.',
    'Experiment with the switches below, then use the number workspace and PC configuration. A switch learns source MAC locations from actual traffic; check its table after a successful ping.',
  ],
  L03: [
    'An IP network is a group of addresses sharing a network prefix. A gateway is the router a host uses for destinations outside that local network.',
    'ARP finds a local IPv4 next-hop MAC address. The router removes the incoming Ethernet frame, chooses a route by destination IP, and builds a frame for the outgoing link.',
    'Reuse your console skills. Configure the two R1 LAN interfaces and enable them. Each host needs its own local gateway. Use ping and Network Journey to test both directions.',
  ],
  L04: [
    'Subnetting divides an address block into smaller aligned blocks. /26 leaves six host bits: 64 total addresses, usually 62 usable IPv4 host addresses.',
    'The network address has all host bits 0; broadcast has all host bits 1. Ordinary hosts use addresses between them. VLSM chooses different block sizes; blocks must be aligned and must not overlap. IPv6 uses 128 bits and has no broadcast address.',
    'Try the worked prefix example below before the allocation desk. The current prototype work order uses its displayed host counts; use those counts rather than guessing from a title.',
  ],
  L05: [
    'TCP provides an ordered reliable byte stream; UDP carries datagrams without that reliability service. Neither guarantees that the destination application is healthy.',
    'DNS maps names to addresses. DHCP supplies addressing settings. HTTP serves web content. SSH protects a remote management session. These are different services with separate failure conditions.',
    'Test the IP path, then DNS lookup, then the HTTP service. A successful ping cannot prove that a web server is enabled. Conceptual TCP/UDP cards do not simulate full transport connections.',
  ],
  L06: [
    'Design starts with who needs to communicate and what services they need. A symptom is what failed; a hypothesis is a testable possible cause.',
    'Change one relevant setting, run a diagnostic, and record the observed result. A repair is verified by actual communication, not by the number of commands entered.',
    'Reuse cabling, addressing and service skills. Record symptom, hypothesis, test, change and verification in separate lines of your incident report.',
  ],
  L07: [
    'A VLAN creates a separate Layer 2 broadcast domain. Devices on one physical switch may belong to different VLANs.',
    'An access port normally carries one VLAN. A trunk carries allowed tagged VLANs; the native VLAN handles untagged traffic. Router subinterfaces provide Layer 3 gateways between VLANs.',
    'Inspect access membership, trunk allowances, native VLAN and gateway subinterfaces. A connected cable alone cannot bypass VLAN separation.',
  ],
  L08: [
    'Redundant links provide alternate paths, but Layer 2 loops can repeatedly circulate frames. STP blocks selected paths to avoid those loops.',
    'EtherChannel groups compatible links. HSRP represents a shared gateway with failover; SLAAC derives IPv6 addressing from router advertisements. DHCPv4 allocates a lease with gateway and DNS settings.',
    'The STP, HSRP and SLAAC cards are conceptual illustrations in this prototype. EtherChannel and DHCP repairs use the documented simplified network engine. Renew a lease only after the server and path work.',
  ],
  L09: [
    'Port security restricts which source MAC addresses are accepted on an access port. It is a Layer 2 restriction, not an encryption mechanism.',
    'An SSID names a wireless network. A matching security key permits the simulated association. Real radio conditions and full authentication exchanges are outside this model.',
    'Check access mode before security settings. Diagnose wired reachability and wireless association separately; one working path does not prove the other is correct.',
  ],
  L10: [
    'A route describes a destination network and how to reach it. A next hop is an adjacent router, not the final remote host.',
    'Routers prefer the most specific matching prefix. A default route covers destinations without a more specific match. Replies need their own valid routes.',
    'Inspect each router table and connected interface. Follow the request and return paths. Network Journey shows router processing using the current configured topology.',
  ],
  L11: [
    'A DHCP relay forwards requests toward a remote DHCP server. The server must offer settings for the client network and be reachable in both directions.',
    'An A record maps a name to IPv4. IPv6 routing uses IPv6 prefixes and next hops; a working IPv4 route does not automatically create an IPv6 route.',
    'Verify the relay, renew the client lease, inspect its gateway and DNS settings, test IP reachability, then resolve the archive name against the actual DNS record.',
  ],
  L12: [
    'Troubleshooting starts with evidence. Check physical links, local addressing, VLANs, routing, leases and name resolution in an order that narrows the fault.',
    'Several faults can coexist. Repairing a DNS record will not fix a disconnected cable, and fixing a forward route will not create a missing reply route.',
    'Inspect each of the six fault families independently. Use actual diagnostics after every repair and describe the verified changes in the incident report.',
  ],
};
export function SignalConcepts() {
  const s = useGame(),
    [value, setValue] = useState(42),
    [prefix, setPrefix] = useState(26);
  const rows = concepts[s.level];
  if (!rows) return null;
  const size = 2 ** (32 - prefix);
  return (
    <section className="work-brief">
      <h3>SIGNAL · Understand before configuring</h3>
      {rows.map((row) => (
        <p key={row}>{row}</p>
      ))}
      <button onClick={() => s.open('journey')}>Open SIGNAL Network Journey</button>
      {['L02', 'L04'].includes(s.level) && (
        <>
          <h4>Explore bits and address blocks</h4>
          <p>Toggle each bit. The total is the sum of the enabled place values.</p>
          <div className="chips">
            {[128, 64, 32, 16, 8, 4, 2, 1].map((bit) => (
              <button key={bit} aria-pressed={!!(value & bit)} onClick={() => setValue(value ^ bit)}>
                {bit}: {value & bit ? 1 : 0}
              </button>
            ))}
          </div>
          <p>
            Decimal {value} = binary {value.toString(2).padStart(8, '0')} = hexadecimal{' '}
            {value.toString(16).toUpperCase().padStart(2, '0')}
          </p>
          <label>
            Worked prefix for 192.168.80.0
            <input
              type="range"
              min="24"
              max="30"
              value={prefix}
              onChange={(e) => setPrefix(Number(e.target.value))}
            />
          </label>
          <p>
            /{prefix}: mask 255.255.255.{256 - size}; network 192.168.80.0; broadcast 192.168.80.{size - 1};
            usable 192.168.80.1–192.168.80.{size - 2}; capacity {size - 2} hosts. Next aligned block starts at
            .{size}.
          </p>
          <small>This is an interactive worked example, separate from the live device configuration.</small>
        </>
      )}
    </section>
  );
}

# Content coverage

All 76 indexed scenes, 414 dialogue entries and 1,161 script records are extracted without rewriting. Dialogue records retain speaker, emotion, source line, scene and level IDs. The in-game archive includes verbatim stage directions for visited scenes; Professor View can inspect all scenes.

| Chapter | Interactive prototype pathway | Simplification / remaining coverage |
|---|---|---|
| Prologue | Classroom, locked lab, scripted arrival, Concourse and Roleforge dialogue | Transit and ceremony cinematics are simple scene presentation, not fully scripted environmental choreography |
| L00 | Camera/teleport, cube grab/release, PC and port inspection, hostname, tablet/handbook, cable endpoints, live Link Inspector, detach/repair, hints, save | Consolidated ten-condition orientation, rather than 18 independently tracked GDD steps; cube interaction is click/grip toggle rather than arbitrary spatial placement |
| L01 | Two-PC switched network, switch name/secret/save, successful packet delivery | Encapsulation is a separate guided observation card |
| L02 | /26 mask configuration, physical repair, source MAC learning | Number workspace computes representations; no animated delivery-lock puzzle |
| L03 | Exact named two-switch/one-router topology, host gateways, interface state, local ARP, bidirectional reachability | Uses scored 172.16 addresses; guided topology sheet's 192.168 addresses are preserved as source rather than mixed into this fixture |
| L04 | VLSM 45/18/9 allocation, manual IPv6, IPv4 diagnosis | Prototype diagnostic IPv4 LANs are explicit supplementary fixtures; not all five authored stations have separate environments |
| L05 | DNS/IP/HTTP distinction, HTTP repair, management flag and configuration save | Full SSH key/domain/VTY prerequisites and TCP/UDP stack behavior are not simulated |
| L06 | Cable construction for office PCs/router/server, diagnostics, HTTP and five-stage report | Report text is not semantically graded |
| L07 | HR/Sales VLANs, trunk list, subinterfaces, management/native checks | Not every switch management CLI command is supported |
| L08 | Bundle member compatibility and router DHCP lease repair | STP, SLAAC/DHCPv6 and FHRP are explicit conceptual cards |
| L09 | Authorized MAC restriction and SSID/key association to router | Wireless authentication is simplified; no RF/WLC simulation |
| L10 | Three-router static/default routing, forward and return paths, saved configuration | Scored 172.16 fixture; not a full per-packet router visualization |
| L11 | IPv6 static routing, remote DHCP relay, server DNS A-record correction | IPv6 transit prefixes are prototype documentation-prefix assumptions; author requested fixture validation |
| L12 | Six curated physical/IP/VLAN/route/DHCP/DNS fault families, endpoints and report | Report quality is manual; dramatic environment corruption is limited |
| Endings | Exact Stay/Return dialogue and sequel sting, final choice UI | Fully animated endings are not provided |

## Narrative sequencing

Prologue scenes follow source order. Orientation confirmations wait for actual interactions. Each chapter's final revelation and next chapter are gated by mandatory network checks. On completion, the authored final chapter conversation opens. Intermediate teaching conversations remain replayable and are not all bound to individual source-line triggers; this is a remaining gap from the full event-by-event screenplay specification.

## Assumptions

- Missing physical details are represented by stable generic Ethernet sockets. L03/L07/L12 names follow the topology sheet.
- Curriculum and hidden QA values are separated. Work-order requirements may show required names, parent networks and capacities, but not an auto-filled solution.
- Eight characters share a procedural humanoid construction with source-specific colors/accessories. Cael and Shade share anatomy.
- Lab, archive, address district and enterprise chapters reuse the modular courtyard shell with different signposting and equipment. A fully distinct environment for every scene remains future work.

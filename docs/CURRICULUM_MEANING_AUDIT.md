# Definitions, purpose and earlier-skill audit

The earlier implementation did not have an explicit prerequisite audit. Demo explanations used broad keyword matches and a generic fallback. This change adds a shared, authored meaning catalog to the actual demonstration plans and L01–L12 teaching conversations. It preserves their required simulation actions and validators.

Every generated teaching line and every L00–L12 demonstration action now has a definition, an explanation of what the operation means, and why it matters. Commands additionally explain actual destination, mask, next-hop, hostname and secret parameters where applicable. Bulk interface demonstrations derive their topics from the fields actually changed in the scenario. Copy and Generator selection explicitly explain that execution has not yet occurred.

## Introduction order

| First explanation | Topics |
| --- | --- |
| L00 orientation | Tools, physical Ethernet links, basic command input |
| L01 | IOS modes, device identity/protection, running/startup configuration, IPv4/masks, interface state, ping/trace, MAC learning |
| L02 | Binary/hexadecimal place values, encapsulation/decapsulation |
| L03 | Gateways, ARP, routed forwarding; DNS field definition when it first appears in host settings |
| L04 | Subnetting/VLSM, IPv6 addressing and its separate forwarding requirements |
| L05 | Transport protocols, HTTP, SSH; practical service/name-resolution explanations |
| L06 | Evidence-based troubleshooting and reporting |
| L07 | VLANs, access/trunk/native policy and logical router subinterfaces |
| L08 | Redundancy/EtherChannel, DHCP allocation; conceptual HSRP and SLAAC |
| L09 | Port security, SSID/key and wireless association |
| L10 | Static/default routes, destination prefixes and next hops |
| L11 | Remote DHCP relay; reuse of DNS and IPv6 foundations |
| L12 | Combined diagnosis and repair using those earlier foundations |

Newly introduced concepts that have no direct configuration action (for example transport awareness) are included in their level's introductory dialogue. Previously introduced procedures retain their existing hands-on steps; definitions and purpose remain attached to their current use. Earlier lessons are available for review without forcing a second full CLI introduction every time.

The audit checks that each prerequisite is scheduled no later than its dependent concept, that every referenced topic has actual explanation content in its introduction level, and that no generated demo/guided action references a future introduction. It caught host forms asking for DNS before the former L05 definition; L03 now defines that field. It also caught the L08 local lease label incorrectly referring to a relay; that action now describes a local server.

## Jumping to a higher chapter

Student and Professor teaching show an Earlier skills review listing the introduction chapter, definition, meaning and purpose. It distinguishes completed earlier lessons from lessons absent from that profile. Professor jumps therefore do not silently assert that the earlier campaign was completed. Current actions still explain their operations and remain backed by the existing simulator validators.

Lesson completion records are evidence of finishing the guide, not proof of human mastery. This audit verifies authored coverage and order, not a replacement for learner evaluation. HSRP, STP and SLAAC remain identified as conceptual illustrations; it does not claim new full protocol emulations.

## Controller layout

The compact Professor shortcut is now at the top right, with an explicit height limit that leaves the bottom-right controller area clear. It can minimize to its header and expand again. Full playback controls remain at the left. Browser checks measure non-overlap at 1440×1000, 1000×720 and 1280×600.

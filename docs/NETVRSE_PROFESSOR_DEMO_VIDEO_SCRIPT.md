# NetVRse: The Unassigned — Professor Course-Demo Video Script

## Video format

Record one continuous screen capture with the **Professor Full-Course Demo** open. Keep the demo panel in a corner, translucent, and readable. Use **Play All** for the authored demonstration, pause at the checkpoints below, and use **Next Step** when the professor needs to see one action clearly. Do not record a student's score or independent answer as if it were the demonstration.

**Voice-over rule:** say what the player sees, why it matters, what control is used, and how success is verified. Captions should repeat the current objective and the exact device/window being demonstrated.

## 00:00 — Opening and controls

**Show:** Home menu → Watch Full Professor Course Demo. Show the course panel, Meta Quest controls, keyboard controls, Play All, Pause, Next Step, Skip Level, Restart Demo, and the level-coverage strip.

**Narration:** “This is NetVRse: The Unassigned, a story-driven networking laboratory. The professor demo runs the authored teaching flow without changing student scores. Each level first explains the concept, demonstrates the action, validates the result, and then leaves a separate Do It Yourself challenge. I can pause, move one step at a time, restart, or skip a chapter. The translucent window lets us see the simulated network behind the explanation.”

## L00 — Orientation: learn the laboratory controls

**About:** The player learns movement, controller input, looking, interaction, dialogue history, the Tool Tablet, Handbook, device selection, and physical evidence.

**Show in order:**

1. The student seated in the computer laboratory; show the objective and controller prompt.
2. Stand using the Quest trigger or keyboard `E`; look toward the front door and inspect it.
3. Inspect a workstation and select PC-01; open its device information and ETH0 socket.
4. Open the Tool Tablet, Handbook, Cable Inventory, and Link Inspector.
5. Take a cable, attach it to the demonstrated socket, detach one end in Link Inspector, and reconnect it.
6. Open Pause and save a checkpoint, then restore the conversation window.

**Narration:** “This chapter teaches interaction before networking theory. The important result is not a score: the player learns how to look, select, open a tool, grab a connector, verify a link, and recover from a mistake.”

**Skip later:** Do not repeat controller basics, opening the tablet, or selecting a device in every later level. Show a brief caption: “Previously taught interaction; now applying it to a new networking concept.”

## L01 — First LAN: Ethernet, switching, identity, and a ping

**About:** Build a two-PC wired LAN, configure SW-01, save it, and observe a local message.

**Show in order:**

1. SIGNAL explains PC, Ethernet cable, switch, port, MAC address, and local network.
2. Open Cable Inventory → take an Ethernet cable → select PC-01 ETH0 → select SW-01 ETH1; verify Link Inspector says LINK UP.
3. Repeat PC-02 ETH0 → SW-01 ETH2; verify the second exact link.
4. Select SW-01 → Device Inspector → Terminal. Explain `Switch>` user EXEC, `enable` and `Switch#` privileged EXEC.
5. Demonstrate `configure terminal`; explain `(config)#` global configuration mode.
6. Enter the authored `hostname` value and `enable secret` value; explain each parameter and why protection matters.
7. Execute `end`, then `copy running-config startup-config`; show the saved confirmation.
8. From PC-01 Terminal demonstrate `ping` to PC-02, explain that ping tests reachability using ICMP, then show `tracert` and the local route.
9. Open Send PDU and step through the ICMP request/reply: application request, ICMP/IP packet, Ethernet frame, physical link, switch forwarding, and decapsulation.

**Narration:** “This is the first complete teach-then-practice loop. Every click, command, reason, and verification is visible. The later independent task uses the same tools with a different authored answer.”

## L02 — Addressing foundations: binary, hexadecimal, masks, and MAC learning

**About:** Repair a LAN, use a `/26` mask, and observe how a switch learns MAC addresses.

**Show:** SIGNAL’s place-value mini lesson for decimal, binary, and hexadecimal; the network/host split; configure the demonstrated interfaces; open the switch MAC table; send a PDU and pause at the learned ingress and egress ports.

**Narration:** “The player is not asked to guess a mask. The visual lesson shows why `/26` creates aligned blocks and how the switch records a source MAC before forwarding a frame.”

**Skip later:** Decimal/binary/hex definitions are review from this chapter; later chapters show only the new addressing operation.

## L03 — Routers and gateways

**About:** Send traffic between networks through a default gateway and observe router re-encapsulation.

**Show:** Configure host gateway; configure router interfaces; enter the authored route; run `show ip route`; send a PDU across the router.

**Narration:** “The IP packet keeps its end-to-end source and destination, but the Ethernet frame is rebuilt for the next link. The gateway is the local router interface, not the final destination.”

## L04 — Subnetting and IPv6

**About:** Calculate aligned subnet blocks, distinguish network/broadcast/usable addresses, and configure IPv6.

**Show:** Work Order allocation desk; SIGNAL’s worked subnet calculation; apply the authored rows; configure IPv6 interfaces/routes; compare IPv4 ICMP and ICMPv6 PDU views.

**Narration:** “Subnetting is shown as a calculation and a visual address boundary, not a memorization test. IPv6 uses a separate address and route family and has no broadcast address.”

## L05 — Services and transport

**About:** Separate IP reachability from DNS, HTTP, TCP, UDP, and SSH behavior.

**Show:** Ping a server; open DNS records and resolve a name; enable/disable HTTP and show the different result; open the PDU transport badge for TCP/UDP; demonstrate the TCP SYN, SYN-ACK, ACK sequence.

**Narration:** “A successful ping proves a path, not that a web service is working. DNS translates a name, TCP provides an ordered connection, UDP sends datagrams, and SSH protects management access.”

## L06 — Evidence-based troubleshooting

**About:** Build a hypothesis, test it, change one cause, and verify the result.

**Show:** Work Order symptom; inspect physical link, addressing, VLAN, route, and service separately; run the relevant diagnostic; record symptom → hypothesis → test → change → verification; replay the repaired PDU.

**Narration:** “The professor pauses after each fault. A command result is evidence about one setting; it is not proof that the entire service works.”

## L07 — VLANs, trunks, and router subinterfaces

**About:** Separate Layer 2 broadcast domains and route between them.

**Show:** Configure access VLANs; configure the trunk’s allowed VLANs and native VLAN; configure router subinterfaces with `encapsulation dot1Q`; send a PDU and inspect the 802.1Q tag on the trunk frame.

**Narration:** “An access port belongs to one VLAN. A trunk carries tagged VLAN traffic. The router subinterface supplies the gateway between VLANs.”

## L08 — Redundancy and alternate paths

**About:** Understand loop prevention, bundled links, alternate paths, and DHCP allocation.

**Show:** Display the redundant topology; demonstrate the simplified STP/EtherChannel behavior; configure the authored bundle; repair the DHCP pool; renew a client lease with `ipconfig /renew`; replay a PDU over the usable path.

**Narration:** “Redundancy is not simply ‘more cables.’ Compatible links can be bundled, and Layer 2 loops must be controlled. DHCP evidence is checked separately from path evidence.”

## L09 — Admission and wireless security

**About:** Restrict accepted source MAC addresses and configure wireless association.

**Show:** Configure port security; show an unauthorized MAC being rejected; configure SSID and security key on the wireless service; associate the client; verify the client receives a usable path.

**Narration:** “A connected cable does not prove admission. Port security and wireless association are separate checks with separate evidence.”

## L10 — Multiple routed hops

**About:** Configure routes across several routers and verify request and reply paths.

**Show:** Identify the destination prefix; configure each missing route and next hop; run `show ip route`; use `tracert`; step through multiple PDU hops.

**Narration:** “Each router chooses the most specific matching route. The end-to-end IP addresses remain the same while the Layer 2 frame changes at every routed hop. The reply path must also exist.”

## L11 — DHCP relay, DNS, IPv4, and IPv6 services

**About:** Repair remote address assignment, DNS records, IPv6 routing, and service verification as separate tasks.

**Show:** Configure the DHCP pool and relay helper; renew the client lease and inspect gateway/DNS values; repair the authored DNS A record; verify IPv4, IPv6, name resolution, and HTTP independently; inspect each PDU evidence trail.

**Narration:** “DHCP assigns settings; DNS maps a name; routing carries the packet. One successful check must not be mistaken for all three.”

## L12 — Integrated incident diagnosis

**About:** Find the first failed hop, repair multiple faults, document evidence, and replay the solved journey.

**Show:** Start with the symptom; run a client diagnostic; inspect physical links, interfaces, VLANs, routes, DHCP, DNS, and services in that order; stop at the first failed hop; repair only that cause; rerun the test; repeat until the complete path and service pass; open PDU and show the repaired journey.

**Narration:** “This is the integration chapter. Earlier definitions are not reread in full; the professor demonstrates how the student combines them into a repeatable troubleshooting method.”

## Freeplay showcase — after L12

**Show:** Switch to Freeplay and explain that it is unscored experimentation.

1. Map: inspect devices, ports, and links.
2. Cable Inventory: choose straight-through or crossover cable, select each endpoint, attach sockets, and verify Link Inspector.
3. Link Inspector: detach a connector, reconnect it, and confirm LINK UP.
4. Device Inspector: select a device, open Config, Terminal, and Command Generator.
5. Terminal: enter commands one at a time; Generator is an assisted alternative, not an automatic answer.
6. Tool Tablet: open Work Order, Handbook, PDU Simulation, and device tools; explain that windows can be moved, resized, and closed.
7. PDU Simulation: send a packet, step through request/reply, inspect TCP/IP and OSI mapping, and open the device evidence.
8. Server Rack: place router/switch devices, reposition them, and explain that Freeplay changes do not alter scored student progress.

**Narration:** “Freeplay is where the professor can demonstrate the complete tool vocabulary without waiting for campaign progression. The campaign taught the concepts in order; Freeplay lets us rehearse the operations freely.”

## Closing — what the prototype proves

**Show:** Return to the course coverage strip, then the home menu.

**Narration:** “NetVRse combines story dialogue, SIGNAL teaching windows, real configuration actions, validated objectives, packet evidence, and a separate independent challenge. The professor can pause or inspect any step, while the student’s scored progress remains separate from this demonstration.”

## Recording checklist

- Record at 1080p or higher; keep captions readable.
- Pause 2–4 seconds after every device selection, command, link change, and PDU layer.
- Keep the professor panel in a corner; do not cover the active port or new link.
- Use the authored scenario values shown by the demo; do not invent replacement values in narration.
- Mark each L00–L12 chapter with an on-screen title card.
- End each chapter by showing its validation result before moving on.

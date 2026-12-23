# NetVRse packet simulator curriculum

This addendum is synchronized with the guided teaching flow and the live PDU simulator. The player does not just read this sequence: the dialogue opens the PDU window, waits for the student to send the authored source-to-destination request, waits for the event timeline to be stepped through, and then explains the observed result before continuing.

## Shared packet lesson sequence

1. SIGNAL explains the level’s packet idea and opens **Tool Tablet → Send PDU / Simulation**.
2. The student reads the source, destination, and event timeline before sending.
3. The student selects the authored source PC, enters the authored destination IP, and clicks **Send PDU**.
4. The student pauses or plays the request and reply, then clicks **Next event** through the complete timeline.
5. The student opens a hop with **Inspect device** and reads the layer stack:
   - **Application:** ping diagnostic message / ICMP echo request or reply.
   - **Transport:** no TCP or UDP header; ICMP is carried directly by IP.
   - **Internet:** IPv4/ICMP or IPv6/ICMPv6 packet, with end-to-end source and destination IPs.
   - **Network access:** local Ethernet frame, MAC addresses, medium, and any 802.1Q VLAN tag.
   - **Physical:** the current link hop.
6. SIGNAL explains the result. A switch forwards a local frame; a router removes the incoming frame and creates a new frame for the next link while the end-to-end IP destination remains unchanged.
7. Only after the complete request/reply timeline is inspected does the guided dialogue unlock the next practical action.

## OSI bridge inside every L01-L12 packet lesson

The simulator uses practical TCP/IP names, while SIGNAL explicitly maps them to OSI terminology:

- OSI 7-5 Application, Presentation and Session -> TCP/IP Application.
- OSI 4 Transport -> TCP/IP Transport.
- OSI 3 Network -> TCP/IP Internet.
- OSI 2 Data Link -> TCP/IP Network access.
- OSI 1 Physical -> TCP/IP Physical.

The student reads this mapping in the PDU event view after stepping through the packet. It is a vocabulary bridge, not a second configuration system.

## Level progression

| Level | Packet lesson focus | What is new | What is review-only |
|---|---|---|---|
| L00 | Orientation preview | How to open tools and inspect evidence | No network PDU is required yet |
| L01 | PDU, ICMP, IP packet, local Ethernet frame | Read a complete local packet journey | Tool/window handling and physical-link inspection |
| L02 | MAC learning and switch forwarding | Compare source/destination MAC behavior at SW-01 | PDU send/read sequence |
| L03 | Router re-encapsulation and next hop | See a router create a new local frame | ICMP/IP and switch forwarding |
| L04 | IPv6 / ICMPv6 versus IPv4 / ICMP | Compare address families and message types | Event timeline and frame reading |
| L05 | ICMP evidence versus TCP, UDP, DNS, and HTTP | Understand that ping is not an application test | Packet send and router/switch reading |
| L06 | Evidence-based troubleshooting | Find the last successful hop and form a hypothesis | Layer names and hop inspection |
| L07 | VLAN tags on trunk frames | Read 802.1Q tags and access/trunk differences | Router and IP packet behavior |
| L08 | Usable path versus redundancy | Compare the observed path with backup topology | Frame/packet layer reading |
| L09 | Admission before packet forwarding | Relate port security/wireless association to packet reachability | PDU timeline and IP proof |
| L10 | Multiple routed hops | Follow next-hop decisions across routers | Router re-encapsulation |
| L11 | IP journey versus DHCP/DNS evidence | Keep packet delivery separate from lease and name-resolution proof | Layer stack and path inspection |
| L12 | First failed hop, repair, replay | Use packet evidence to isolate one of several faults, repair it, and replay | All previously learned layer names |

The packet simulator is an instructional observation tool. It is not a complete TCP/IP or hardware emulator: the prototype models ICMP journeys, selected forwarding hops, local frames, VLAN tags, and return-path validation. TCP/UDP behavior is explained at the appropriate application lesson and is verified through the level’s service checks rather than falsely represented as a ping header.

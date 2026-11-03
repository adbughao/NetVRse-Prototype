# Readable teaching, action highlights and Freeplay PDUs

## Teaching presentation

Student and Professor teaching use the same safe React text renderer. Definitions appear in blue boxes, meanings in purple, purposes in green and action instructions in numbered amber boxes. Important terms and device/address values are bold; authored commands use inline code styling. Labels accompany the colors. The renderer does not execute HTML from lesson text.

Actual demo results use a short bulleted callout. Interface changes list the fields that changed instead of dumping every interface property. Route and DNS differences identify the affected destination or record; DHCP differences identify the changed pool values or lease. Existing action gates and scenario-specific values remain unchanged.

## Demonstration highlights

Green, non-interactive overlays identify the current visible demo control, configuration field or command. The submitted CLI command also receives a green highlight in the actual console output. A dashed cyan outline identifies the next control when it is visible. Overlays use the real control bounds, follow scrolling and cannot intercept clicks.

Generator selection, its parameter field, Copy-to-terminal, the console input/Execute button, cable sockets, interface changes and service/host fields have explicit targets. Bulk interface demonstrations open the relevant port editor and highlight the authored fields being changed. Student hands-on practice retains its normal action validation; a visual highlight does not satisfy an objective.

## Use the PDU feature

1. Enter **Freeplay sandbox**.
2. Open **Send PDU / Simulation** from the bottom toolbar or Tool Tablet.
3. Select a source device and enter a destination IPv4 or IPv6 address.
4. Click **Send PDU**. The starter network can test PC-01 to 192.168.1.20.
5. Watch the green request envelope; the reply is amber, and blocked events are red. Click the envelope label to reopen its inspector.
6. Use Pause, Next/Previous event, Replay and the event list to inspect individual stages.
7. Inspect any visited device's **pdu** tab to see its captured events, inbound/outbound ports, MAC addresses, VLAN tag, end-to-end IP addresses and ICMP request/reply type.

Each send computes a fresh ICMP trace using the same forwarding decisions as the network engine. Request and return paths are checked independently; an asymmetric reply failure is not shown as a successful exchange. Switch forwarding preserves the frame MAC addresses within a local segment, while routing exposes the new next-link frame. Physical ports and wire tags come from the selected actual path, including routed VLAN subinterfaces and the existing wireless model.

Playback animates the diagnostic capture. It does not configure devices, learn new live MAC/ARP state, mark student objectives, or award points. PDU history is kept for the current app session and retains each capture's playback position. Configuration changes stop playback and mark earlier captures OLD TOPOLOGY; send a new PDU to test the changed network. Historical headers remain inspectable.

This is an ICMP/ICMPv6 selected-path inspector, not a complete Packet Tracer protocol emulator. It does not fabricate transport headers, checksums, measured TTL values, every flooded frame or electrical signals. When the engine cannot complete a link-layer segment, it identifies the last known IP device and its actual failure reason rather than inventing an exact switch discard port.

## Verification

Unit coverage checks exact request/reply ports, router MAC rewriting with stable packet addresses, asymmetric return failure, VLAN/link failures, IPv6, independent playback positions, stale-topology protection, student isolation and safe formatting. Browser checks exercise Freeplay delivery, per-device inspection, stale-state handling, numbered/color-coded teaching, real control-bound overlays and the existing teaching/demo flows. Screenshots are in this directory.

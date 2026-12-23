# NetVRse: The Unassigned — Complete Dialogue and Demonstration Archive

> Generated from the current prototype source. This is the single reference file for authored story dialogue, character lines, SIGNAL teaching text, guided action instructions, packet lesson wording, Professor Demo captions, and Freeplay showcase text.

## How to read this archive

- **Story dialogue** is the authored narrative conversation for each level and scene.
- **Guided Teaching / SIGNAL** is generated from `teachingConversation.ts`, `l01Dialogue.ts`, `solutionGuide.ts`, and the authored scenarios. The source sections are included verbatim so no runtime-generated instruction is omitted.
- **Professor Demo** is the separate unscored demonstration flow. It shows real actions before Do It Yourself.
- **Freeplay** is the unscored toolkit showcase after L12.

## Contents

1. Story dialogue by level
2. SIGNAL and guided teaching source
3. Demonstration and Freeplay source
4. Authored level and objective metadata

---

# 1. Story dialogue by level

## Orientation / Prologue

### Scene `P2-S001`

**PROFESSOR:** A computer network lets devices send and receive information. Today we'll begin with the simplest question: how can a message find the right receiver?

**STUDENT:** A message could find me after a nap.

**PROFESSOR:** We start with the sender, the receiver, and the connection. Next time, we'll study the devices that make it possible.

**STUDENT:** Just five minutes.

### Scene `P2-S002`

**STUDENT:** Huh? Where did everyone go?

**STUDENT:** Seven?! They left me here?

**STUDENT:** Great. Trapped with the routers. I don't even know what they do.

**STUDENT:** Nope. That's not normal.

**STUDENT:** Transfer WHAT?

### Scene `P2-S003`

**STUDENT:** Why am I traveling with numbers?

**UNKNOWN SYSTEM VOICE:** Unrecognized arrival. Registry transfer complete.

### Scene `P2-S004`

**STUDENT:** Where... am I?

**PIP:** You! You're late for IPD!

**STUDENT:** For what?

**PIP:** Initialization and Provisioning Day. Our roles are assigned today.

**STUDENT:** Roles? Are all of you computer parts?

**PIP:** No. We OPERATE the equipment and help networks do their jobs. Real switches are devices; we are workers who maintain them.

**STUDENT:** Then what about Frame Courier?

**PIP:** Frame Courier is the role I would rather avoid. I hope I can become a Router Navigator someday. The orange rectangle is the symbol for an Ethernet frame, not a tiny worker inside a cable.

**ANNOUNCER:** Welcome! Everyone begins as unassigned code in our story. Today the Registry gives each citizen a job helping information travel safely and correctly. No one job is the whole network!

**PIP:** Come on. The ceremony's starting!

**STUDENT:** I don't remember signing up.

### Scene `P2-S005`

**PIP:** My turn. Please be Router Navigator. Please.

**ANNOUNCER:** Citizen Pip: Frame Courier — local Ethernet delivery support.

**PIP:** ...Courier?

**STUDENT:** What's wrong with that?

**PIP:** Routers have maps. I have a delivery trolley.

**ANNOUNCER:** Scanning... no assigned role. No origin record.

**CROWD:** That has never happened!

**STUDENT:** I told you I'm not from here!

### Scene `P2-S006`

**SIGNAL:** Unregistered player found. Choose a name so I can address you.

**SIGNAL:** Welcome, PLAYER_NAME. I am SIGNAL: System Interface for Guidance, Navigation, and Assisted Learning.

**STUDENT:** Who are you? And why is everybody frozen?

**SIGNAL:** The Registry has paused your ceremony while it checks the anomalous record. Everyone else is unaware of this window.

**STUDENT:** I'm a student. I need to go home.

**SIGNAL:** Return path unavailable. Your origin is not recognized by the Registry.

**STUDENT:** So I'm trapped?

**SIGNAL:** Your destination has not been identified. You may learn how this world's networks operate while your record is investigated.

**STUDENT:** I'm supposed to learn networking in class. I fell asleep in that class!

**SIGNAL:** Then the lesson will be relevant.

**STUDENT:** You're not even pretending to be reassuring.

**SIGNAL:** Would you like to begin orientation?

**PLAYER CHOICE:** [Begin] / [Review this dialogue]; no meaningless refusal loop. Choosing Review opens the previous lines. Begin raises a clear portal.

**STUDENT:** Fine. But if I get another activity today, I'm complaining to the Dean.

### Scene `L00-S01`

**STUDENT:** Another lab?

**SIGNAL:** The Training Grounds are a safe practice environment. We begin with how to move and handle objects.

**SIGNAL:** Look at the cube. Hold the grip button to pick it up, then release the grip to put it down.

**SIGNAL:** You controlled the object. Now point your controller ray at the blue button and press the index trigger.

**SIGNAL:** Choose the glowing floor marker with your left thumbstick to teleport. Your view will not be dragged across the room. Use the right thumbstick to snap-turn if you want to face another direction.

**STUDENT:** At least I can move without falling over.

**SIGNAL:** A advances dialogue. B goes back one line. You may move while a normal conversation is open. Press B on a story window to minimize it, then select the compact SIGNAL icon to restore it.

### Scene `L00-S02`

**SIGNAL:** Before you connect a network, learn to recognize a device. Select PC-01.

**SIGNAL:** This rectangular socket is a physical Ethernet port—a connector opening for a network cable. It is different from USB and power sockets. An interface is the hardware or logical connection through which a device communicates.

**STUDENT:** Does 'port' always mean a hole?

**SIGNAL:** No. Later you'll learn software port numbers for applications. The Handbook distinguishes the two meanings.

**SIGNAL:** Inspect the PC monitor. The PC Desktop contains IP Configuration, Command Prompt, Browser, Diagnostics, and Device Information. We'll explore the settings later.

**SCREEN:** C:\>. A disabled example command card shows ipconfig. Only the simulated Windows-style Command Prompt appears.

**SIGNAL:** A Command Prompt accepts commands, which are instructions to a computer. Here, you select a predefined command rather than type it. Choose hostname.

**SCREEN:** PC-01.

**SIGNAL:** That is the computer's name. Each PC has its own desktop and simulated settings.

### Scene `L00-S03`

**SIGNAL:** Press X. Here is your Tool Tablet and NetVRse Authority Handbook. It contains every lesson you've unlocked, small numbered diagrams, contrast cards, IOS/PC command explanations, and a searchable glossary.

**STUDENT:** So I can reread the lesson instead of guessing?

**SIGNAL:** Yes. You can always ask for a scripted hint, but the answer to a scored problem will not be filled in for you.

**SIGNAL:** Now choose the Ethernet patch cable. Hold a connector, move it to PC-01's compatible Ethernet port, and release when the snap outline appears. Attach the second end to switch SW-01.

**STUDENT:** The lights are on. Does that mean the PC can reach everything?

**SIGNAL:** No. Link lights only tell you about physical status. Addressing and forwarding are separate jobs you'll learn next.

**PIP:** Where did you vanish to?

**STUDENT:** Another classroom. Long story.

**PIP:** I need help connecting two computers.

## L01

### Scene `L01-S01`

**STORY QUESTION:** How can a message move between two computers?

**PIP:** My first message is ready, but the computers aren’t connected!

**STUDENT:** A message between computers?

**PIP:** The sender creates the data. The receiver gets it. The network connects the devices so they can exchange it.

**SIGNAL:** A network is a group of connected devices that communicate or share resources. These computers are end devices.

**PIP:** So a diagram alone can show what we need, but the real cables still need to be placed.

### Scene `L01-S01b`

**STORY QUESTION:** Why are networks useful outside a laboratory?

**PIP:** At school, computers share printers and services. At home, smart devices share connections. Workers may bring their own devices to a school or company—BYOD—and services can run in the cloud.

**SIGNAL:** A local area network (LAN) serves an area such as a lab; a wide area network (WAN) spans larger geography; an intranet is private to an organization; an extranet provides controlled access for selected outsiders.

### Scene `L01-S02`

**STORY QUESTION:** Which pieces of equipment will complete the office connection?

**PIP:** My cart can deliver frames, but first we need the devices where the plan says they belong.

**SWI:** A switch receives frames on ports and forwards them inside a local Ethernet network.

**ROUX:** A router forwards IP packets between different networks. You don’t need a separate router to join two PCs on the same switched network.

**SIGNAL:** A topology is a diagram of the network’s connections. A protocol is an agreed rule that lets devices exchange information.

**PIP:** So the lines on our plan represent work we still need to do.

### Scene `L01-S02b`

**STORY QUESTION:** What happens to data before it crosses the Ethernet cable?

**PIP:** If I deliver a parcel, somebody needs to package it for this trip.

**MIRA:** A service creates the application data. A transport protocol may add port information so the receiving application knows where it belongs.

**SIGNAL:** The TCP/IP functions are Application, Transport, Internet and Network Access. Our example uses TCP to make a segment, IP to make a packet, and Ethernet to make a frame. Adding protocol information is called encapsulation.

**SIGNAL:** The OSI model names seven layers; the Session and Presentation layer details are optional Handbook references.

### Scene `L01-S03`

**PIP:** Pick the copper Ethernet patch cable and snap each RJ45-style modular connector into the two PCs and switch. Choose the correct cable after comparing port shapes; do not trust color alone.

**SIGNAL:** Copper UTP links commonly use twisted wire pairs; other media include fiber and wireless. The detailed tradeoffs come in L02.

**SWI:** You also need to name the switch. I'll teach you the first Cisco IOS console steps.

**SWI:** See the >? You're in user EXEC, where you can inspect a limited set of things. Select enable to go to privileged EXEC, shown by #. Think of gaining access to the staff work area.

**SWI:** Use configure terminal to enter global configuration. The (config)# prompt means you may change settings.

**SWI:** The hostname identifies this switch in its configuration. end returns you to privileged EXEC. copy running-config startup-config saves the current settings for later startup. We'll return to passwords and interfaces after you know more about the network.

**SIGNAL:** Which prompt are you in? Pick one: user EXEC >, privileged EXEC #, or global (config)#. A building-access analogy helps you remember, but modes are command contexts, not physical rooms or security policies.

**STUDENT:** I can follow the prompt instead of memorizing every command all at once.

### Scene `L01-S04`

**PIP:** My parcel cannot leave until you build the actual path.

**PIP:** That is an actual working delivery route!

**CHECKPOINT:** Score and stars from network state only.

### Scene `L01-S05`

**PIP:** Thanks for setting up my route!

**STUDENT:** You remember the lab and the orange cards?

**PIP:** I remember your help. Lab? What lab?

**STUDENT:** That's strange.

## L02

### Scene `L02-S01`

**PIP:** The local link still needs a frame, Kori.

**KORI:** I have the destination IP.

**SWI:** The packet still travels over a real link.

**PIP:** A bit is a zero or one. Eight bits make one byte. Copper Ethernet uses electrical signals; glass fiber uses light; wireless uses radio.

**SIGNAL:** Awareness card: UTP versus single-mode and multimode fiber; bandwidth describes potential carrying capacity; latency describes delay; throughput can differ from capacity. Read the short one-page comparison and observe the measured delay indicator in the static example.

### Scene `L02-S02`

**STORY QUESTION:** How can eight bits become an address number we use on a device?

**PIP:** This maintenance lock needs a byte value to open, but the registry printed the value in decimal.

**SIGNAL:** Decimal uses digits zero through nine; binary uses zeros and ones; hexadecimal uses zero through nine and A through F. All can represent the same quantity.

**SIGNAL:** Eight bits make a byte. An IPv4 address has four such octets; the bits of a mask will determine a network boundary in Level 04.

### Scene `L02-S03`

**PIP:** An Ethernet frame is the local-link container. It carries source and destination MAC addresses, a payload and error-checking information.

**SWI:** When a frame arrives I learn its source MAC and which port it entered on.

**SWI:** If a known destination MAC appears I forward to its learned port. For an unknown unicast destination, flooding to other eligible ports may occur.

### Scene `L02-S04`

**PIP:** The link and address bits both matter now. No guessing.

**SWI:** Frames delivered; device settings valid.

**CHECKPOINT:** Scored state saved; L04 subnetting unlock prerequisite recorded.

### Scene `L02-S05`

**STUDENT:** Who changed the map?

**SIGNAL:** Source restricted.

**PIP:** I only remember that you helped with my first delivery. What Training Grounds?

**STUDENT:** Again...

## L03

### Scene `L03-S01`

**KORI:** I know the destination IP. I do not know which neighbor to visit.

**ROUX:** A packet's destination is not the equivalent to its next hop.

**ROUX:** IP stands for Internet Protocol. An IP address identifies a network interface in an IP addressing scheme. The subnet mask or prefix determines which addresses belong to the same IP network.

**ROUX:** For this /24, these devices with 192.168.10.* are local; 192.168.20.* is remote. We will calculate prefixes carefully in L04.

**ROUX:** For traffic outside the host's own subnet, its default gateway is usually an on-link router interface address. It is not always the first usable address. The network administrator chooses a valid interface address.

**KORI:** So the blue packet keeps the remote destination IP even when the orange Ethernet frame is addressed to the nearby router?

**ROUX:** Exactly.

### Scene `L03-S02`

**PIP:** You know the seat number, but don't know the ID badge. Ask the room. That's how I'll explain ARP.

**SIGNAL:** Technically, ARP—Address Resolution Protocol—resolves the MAC address for an IPv4 address on a local Ethernet network. The ARP request is broadcast on that local link; the holder of the IPv4 address responds with its MAC address, usually in a unicast ARP reply.

**SIGNAL:** The result can be cached temporarily. The switch may flood that broadcast Ethernet frame; forwarding an unknown unicast frame is a separate switch behavior.

**ROUX:** IPv6 does not use ARP. It uses Neighbor Discovery with ICMPv6 messages such as Neighbor Solicitation and Neighbor Advertisement; it supports neighbor address resolution and router discovery.

**WORLD OBSERVATION:** The contrast card remains available in the Handbook; the player resumes the real address-resolution task without a recognition prompt.

### Scene `L03-S03`

**ROUX:** We can now configure router R1. Remember the IOS lobby? > is user EXEC; # privileged EXEC; (config)# global; (config-if)# one interface. If a command is rejected, check your prompt first.

**ROUX:** A router removes the incoming Ethernet framing, examines the IP packet, and uses its forwarding table. On the outgoing Ethernet link it builds a new orange frame for the next local hop. The blue packet keeps its destination IP.

**SIGNAL:** Look for the first local hop MAC, not a remote MAC from Building B.

### Scene `L03-S04`

**KORI:** Destination reached. The blue envelope survived!

**ROUX:** So did the orange frames at each hop.

### Scene `L03-S05`

**SHADE:** A connection restored today can be severed tomorrow.

**PIP:** That voice...

**ROUX:** People call that figure Shade. Their interference began years ago.

**STUDENT:** Is someone deliberately breaking the network?

**ROUX:** We need evidence. Rumors aren't a diagnosis.

## L04

### Scene `L04-S01`

**STORY QUESTION:** Why can an IP address belong to one network but not another?

**PIP:** Kori delivered to the right building number but the wrong district!

**KORI:** The number looks correct.

**ROUX:** A number without its network prefix is not enough. Look at the work order before delivering.

**SIGNAL:** An IPv4 address identifies a network interface using 32 bits, usually written as four eight-bit octets. A subnet mask identifies the network bits. A prefix such as /24 means the first 24 bits define the network.

**ROUX:** In the physical view, these lines are cables. In the logical view, matching the prefix explains which devices share a network. One does not replace the other.

**ROUX:** Now we need four smaller networks from the parent 192.168.40.0/24. Moving from /24 to /26 borrows two bits from the host portion. Four aligned blocks result, each with 64 addresses; for an ordinary IPv4 subnet, 62 are usable host addresses.

**SIGNAL:** A valid subnet must be aligned to its prefix. The first address names the network; the last is broadcast.

### Scene `L04-S02`

**STORY QUESTION:** How many host addresses does this department need?

**PIP:** Twenty new office devices need usable IP addresses. I ordered a subnet of the wrong size.

**ROUX:** You can work out the smallest suitable prefix from the required host count.

**SIGNAL:** For a conventional IPv4 subnet with H host bits, ordinary usable hosts equal 2^H − 2. The two reserved values are the network and broadcast addresses. More host bits allow more addresses; more network bits mean a longer prefix.

**ROUX:** A /28 only has 14 ordinary usable addresses, so it would be too small. A /26 can hold 62, but it reserves more address space than necessary for this requirement.

### Scene `L04-S03`

**STORY QUESTION:** How can three departments share one address block without overlapping?

**ROUX:** Different-size subnets can share one parent block. That plan is called VLSM, Variable Length Subnet Masking.

**SIGNAL:** A practical method is to start with the largest requirement, allocate an appropriately sized aligned block, then move to the next largest. Every device’s address must remain inside its assigned block.

**ROUX:** Now the topology plan becomes a real network configuration.

**SIGNAL:** The unused remainder of the /24 parent block stays available for future work; it is not automatically another department.

### Scene `L04-S04`

**STORY QUESTION:** How can a very long address be written clearly and configured on an interface?

**KORI:** Someone put colons all through my new destination label.

**ROUX:** IPv6 uses 128 bits. The hexadecimal address is shown as eight groups when fully written.

**SIGNAL:** Leading zeros inside a group may be omitted. One uninterrupted sequence of zero groups can be compressed to :: once.

**SIGNAL:** A global unicast address is used for ordinary routed IPv6 communication. A link-local address such as fe80::... works on the local link. A link-local address is not meant to identify a remote destination across routers.

**ROUX:** We will use documentation/example prefix 2001:db8:10:1::/64 so this lab does not imply a real Internet assignment.

**TECH FLAG:** [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE] chosen router interface name, exact IPv6 PC GUI fields and command support.

### Scene `L04-S05`

**STORY QUESTION:** What evidence tells us how far a message traveled?

**PIP:** The delivery stopped somewhere, but I can’t tell where.

**ROUX:** Start with a simple reachability test.

**SIGNAL:** ICMP carries network control and diagnostic information. ping can send Echo Requests and observe replies. tracert on a Windows/Packet Tracer-style client can show responding hops toward a destination.

**PIP:** That changed the delivery result, not just the color of the panel.

**ROUX:** An incomplete trace tells you where responses stopped, not automatically the precise root cause.” [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE] for Packet Tracer tracert and hop display support.

### Scene `L04-S06`

**ROUX:** Allocate from the largest department, apply the addresses to the real interfaces, then make the links work. The board records what you actually configure.

**SCORING:** Network state, connectivity and permitted hints only; no conceptual test points.

### Scene `L04-S07`

**STUDENT:** Someone tried to change jobs?

**PIP:** Not everyone likes the role assigned to them.

**STUDENT:** What if they refuse?

**PIP:** People avoid that question.

## L05

### Scene `L05-S01`

**MIRA:** A live network is only a path. A server still needs to be listening for the application.” The existing TCP/UDP and port explanation follows as a brief supported demonstration; advanced windows and port ranges stay in the Handbook.

**MIRA:** A page failing to open does not automatically mean DNS is wrong.

**DOTTI:** Nor DHCP.

**STUDENT:** Then what should I test?

**MIRA:** A client requests a service; a server provides one. A browser is a client application and a web server can send the requested page.

**MIRA:** Below the application, TCP provides reliable ordered byte delivery with acknowledgments and retransmission; UDP sends datagrams without those built-in guarantees.

**OBSERVED PRINCIPLE:** TCP and UDP have different delivery guarantees; neither is simply 'fast' or 'slow'.

**MIRA:** A software port is a number associated with a TCP/UDP application endpoint. It's not the Ethernet socket where a cable plugs in.

**SIGNAL:** The three-way handshake prepares a TCP connection; application data transfer follows. Detailed window algorithms and port number ranges are Handbook-only.

### Scene `L05-S02`

**MIRA:** I handle hostnames; Dotti handles DHCP leases. The outcome of a lookup is not a definition to memorize.

**MIRA:** Applications use protocols such as HTTP for web requests and HTTPS with TLS for protected web access. We will inspect a web service, not configure email or FTP.

**MIRA:** DNS connects a name like archive.netvrse.test with its address. An A record returns an IPv4 address.

**DOTTI:** DHCP gives a client IP configuration, including a subnet mask, gateway and optionally DNS server. DHCP does not translate website names." PLAYER — EXPERIMENT: Open the real client IP Configuration, renew its DHCP address, then query the separate DNS service and observe the different returned data.

**MIRA:** A name can resolve while the web service is still switched off.

### Scene `L05-S03`

**TECH FLAG:** [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE] for minimum SSH sequence on selected router model: hostname R1; ip domain-name netvrse.test; username operator secret <instructor-provided-secret>; crypto key generate rsa (interactive key-size dialog verified on model); line vty 0 4; login local; transport input ssh. Do not implement ACLs or a full SSH client.

**SWI:** Not every network failure begins with a loose cable. Some are caused by attackers or harmful software. Let me show you the incidents our technicians watch for.

**SWI:** Malware means malicious software, such as a program that damages files or steals information. Imagine a forged maintenance tool that does harm instead of repairs.

**SWI:** Reconnaissance means gathering information about devices and services before an attack. It's like someone studying a building's entrances before attempting to get in.

**SWI:** An access attack is an attempt to enter or use something without permission. Repeated unauthorized login attempts are one example. Strong credentials and protected management access reduce this risk.

**SWI:** A denial-of-service attack, or DoS, tries to make a service unavailable. Picture a crowd preventing customers from entering a shop—even though the shop itself is working.

**SWI:** AAA stands for Authentication, Authorization, and Accounting: verify who someone is, decide what they are permitted to do, and record relevant access activity.

**SWI:** A firewall applies traffic-control rules to permit or block network communications. It's one possible defense, not a replacement for secure passwords and device configuration.

**SWI:** These comparisons help us picture the threats. Real attacks involve packets, programs, and credentials—not literal crowds, doors, or guards. Today you'll secure management access; firewall configuration belongs outside this exercise.

**SWI:** Even a perfectly connected network can be harmed by unauthorized configuration. Basic protection includes controlled management access, secure credentials and disabling unused interfaces.

**SWI:** An enable secret protects privileged device mode. We can use a local user and SSH, a protocol that protects remote management sessions, when the device supports it.

**TECH FLAG:** [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE] for cryptographic image, RSA modulus prompt/selection, interface/VTY availability and actual remote SSH login on the selected 2960/2911 device. The ip domain-name form is documented by Cisco; never invent Packet Tracer output. Ensure the switch has a reachable management SVI/IP and correct gateway before testing remote access.

**SWI:** Choosing SSH transport without a hostname/domain, key, local authentication and reachable management network is not a complete working SSH setup.

### Scene `L05-S04`

**MIRA:** Please don't change the PC's address until you have evidence.

**DOTTI:** And if the client already has a valid address, leave the pool alone.

**MIRA:** The name was fine all along. The web service is running; now the page loads. Finally.

### Scene `L05-S05`

**UNKNOWN VOICE:** A role should be a responsibility, not a sentence.

**STUDENT:** That sounds like the rejected role-change request.

## L06

### Scene `L06-S01`

**PIP:** The board will stay red if our real links or configuration do not match the work order. Reading it is how we begin the job.

**PIP:** An office needs a network before closing time. I told them you're good at this.

**STUDENT:** You promised that without asking me?

**PIP:** A vote of confidence.

**SIGNAL:** First read the requirements: number of hosts, sharing and server needs, which networks must communicate, and the test that proves success. Do not start grabbing cables until you know the expected outcome.

**SIGNAL:** Build one guided mini-network. Choose compatible ports and cables, select PC Static IP, set router interface using IOS mode prompts, and verify with ping and show ip interface brief. Create a simple connection table and test report.

### Scene `L06-S02`

**ROUX:** If a device fails, changing ten things at once destroys your evidence. Use a method.

**SIGNAL:** Start with the symptom: what exactly failed? Make a hypothesis: what could cause it? Choose a test that could support or reject that hypothesis. Then state a conclusion, fix one thing and verify.

**ROUX:** Three starting strategies: bottom-up checks physical link, then local forwarding and addressing, then applications; top-down starts with the failing application and works down; divide-and-conquer tests a middle layer, such as ping to a known IP, then decides whether to investigate above or below.

**SIGNAL:** A command output is evidence, not a verdict. Request timed out alone does not name the fault.

### Scene `L06-S03`

**PIP:** You built a whole network! I helped by not touching the controls.

**STUDENT:** That may be your best work.

### Scene `L06-S04`

**STUDENT:** Those buildings were bright when I arrived.

**PIP:** Connections have been failing for years. We keep fixing little parts; the bigger system gets worse.

**STUDENT:** Who's responsible for the world network?

**PIP:** The Network Engineer used to govern the Registry. They vanished when Shade appeared. Nobody knows where they went.

**STUDENT:** So we find them, but we start by fixing what we can reach.

## L07

### Scene `L07-S01`

**SWI:** HR and Sales share this switch. Their communication groups shouldn't be mixed. Read the work order before touching my ports.

**STUDENT:** They're both connected to one switch. How are they different?

**SWI:** A broadcast domain is a set of local interfaces that receive certain Layer 2 broadcast frames. Think of announcements reaching everybody in one room. A VLAN—Virtual Local Area Network—creates separate logical Layer 2 groups on managed switching equipment.

**SWI:** One VLAN is usually paired with one IP subnet in this course's routed designs. VLAN = Layer 2 group; subnet = Layer 3 IP address range. They are related by your design, but they aren't the same object.

**SWI:** Before configuring VLANs, harden the managed switch: set a hostname, secret, console configuration and banner; configure its management IP on an SVI, on a dedicated management VLAN 99, not VLAN 1, with ip default-gateway pointing to the gateway *inside that management subnet*.

**SWI:** Management addresses are separate from HR VLAN 10 and SALES VLAN 20; this prevents an administration interface from being confused with a user gateway.

**SWI:** An SVI is a Switch Virtual Interface. It represents a VLAN in software. A Layer 2 switch management SVI is for managing the switch, not a promise that the switch now routes between VLANs.

**SWI:** For remote administrative access, SSH is safer than Telnet. A complete SSH setup needs compatible device crypto support, identity/domain and user/keys; don't treat transport input ssh alone as sufficient.

**SWI:** We will inspect a known-good SSH-ready template, and verify the required IOS command support on our selected virtual switch." [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE].

**WORLD OBSERVATION:** The contrast card remains available in the Handbook; the player resumes the real address-resolution task without a recognition prompt.

### Scene `L07-S02`

**SWI:** A data VLAN carries an assigned group of user traffic. A management VLAN provides an IP interface for administering the switch. The native VLAN on an 802.1Q trunk has special untagged handling and should match the intended trunk design.

**STUDENT:** So the same switch can manage different kinds of traffic?

**SWI:** Yes. But don't confuse *VLAN type* with a special new cable. The cable is ordinary Ethernet.

**SWI:** A trunk carries several VLANs over one link using identification tags. Picture a shared delivery road with labels telling the warehouse which department owns a parcel.

**SWI:** Limit: on real Ethernet the VLAN identifier is part of the frame tag, not a label glued to a cable.

**SIGNAL:** A trunk is one logical link transporting VLANs, while EtherChannel joins multiple physical links; we'll compare them in L08.

### Scene `L07-S03`

**ROUX:** HR and Sales are in different IP networks, so direct Layer 2 forwarding won't move an IP packet between them. We need a Layer 3 device to route.

**ROUX:** Router-on-a-stick uses one router physical Ethernet interface with logical subinterfaces, one for each VLAN. The switch port to the router is a trunk.

**ROUX:** Another supported design uses a Layer 3 switch: enable routing with ip routing and place IP gateway addresses on SVIs such as interface vlan 10, ip address 192.168.10.1 255.255.255.0.

**ROUX:** This switch can route between its connected VLAN interfaces when its model and required setup support it.

### Scene `L07-S04`

**SIGNAL:** L07 DIY / Based on the new addressing/VLAN table, prepare secure basic switch settings, assign access VLANs, make trunks agree on allowed/native VLANs including tagged management VLAN 99 and separate native VLAN 999, set the switch management SVI in its own 192.168.99.0/24 subnet with a matching ip default-gateway, configure inter-VLAN gateway (router-on-a-stick; L3 SVI optionally as a guided alternate), and verify with show and PC ping.

**SWI:** A port doesn't become Sales just because it has a blue desk beside it. Verify the VLAN.

### Scene `L07-S05`

**STUDENT:** What change was rejected?

**SWI:** Somebody challenged the assigned-role policy. The archives were sealed after Shade's arrival. Nobody knows the whole story.

## L08

### Scene `L08-S01`

**SWI:** Two roads can provide backup, but a loop in a switched Ethernet topology can keep copied broadcasts moving. Spanning Tree Protocol (STP) selects a loop-free forwarding arrangement." PLAYER — EXPERIMENT: Connect a third switch link to create a physical triangle; observe STP place a redundant link into a nonforwarding state, then temporarily disconnect one forwarding path and observe reconvergence.

**SWI:** STP chooses a root bridge as a reference for calculating paths. Some redundant ports do not forward ordinary traffic until needed." PLAYER — LIVE EXPERIMENT: Connect the switches into a triangle, observe the STP-selected nonforwarding port, disable one forwarding cable and watch the redundant path take over. Restore the cable after observation.

**HANDBOOK ONLY:** port roles/states in detail, root priority tuning, PortFast, BPDU Guard, and low-level timers. Do not require configuring STP in the scored DIY.

### Scene `L08-S02`

**SWI:** EtherChannel groups compatible physical switch links into a logical bundle. An individual member mismatch can prevent the intended aggregation.

**SWI:** For a chosen compatible pair, approved IOS may configure channel-group 1 mode active and inspect show etherchannel summary.

### Scene `L08-S03`

**DOTTI:** My department has a rule: never give two active clients the same address from one pool.

**DOTTI:** DHCPv4 has a common four-message exchange: Discover, Offer, Request, Acknowledgment. The server lends a usable address for a lease, within a configured network/pool.

**DOTTI:** An IOS router can provide DHCPv4 service. Configure exclusions globally, then a pool, its network, default-router and dns-server. The DNS server address is advertised by DHCP; DNS records still live on the separate server GUI.

**DOTTI:** If the DHCP server router is across an IP boundary, the client-facing router interface may need ip helper-address [server IPv4]. We will set that in a campus session using the given topology.

**SIGNAL:** STATION 3 CHECKPOINT.

### Scene `L08-S04`

**ROUX:** For IPv6, a router can announce network information using Router Advertisements. A client may make its own address through SLAAC, or receive configuration through DHCPv6.

**SIGNAL:** The detailed managed/other flags, pools, client variations and EUI-64 calculations are in the Handbook. IPv6 default router information normally comes from router advertisements, not DHCPv6.

**TECH FLAG:** [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE] for any optional router DHCPv6 flags or PC responses.

**SCOPING HONESTY:** Official CpE 419 Ch8 uses Configure; this entry-level Tier B demonstration is a syllabus topic introduction, not full implementation of the outcome. Rate Thin, and request adviser approval to defer full DHCPv6 configuration.

### Scene `L08-S05`

**ROUX:** A host needs a usable first-hop gateway to reach remote networks. When one router fails, an FHRP can offer a resilient virtual gateway." PLAYER — EXPERIMENT: Inspect the preconfigured HSRP active/standby states; disable the active router interface, then observe the standby take over the virtual gateway.

**ROUX:** HSRP is one Cisco first-hop redundancy protocol. A guided example may show a virtual IP and active/standby status using show standby brief when supported.

**SIGNAL:** VRRP and GLBP are other FHRP names; their operation is awareness-only Handbook material.

**WORLD OBSERVATION:** Trigger the active gateway interface failure in the guided HSRP scenario and observe which standby router takes over the same virtual gateway.

### Scene `L08-S06`

**SWI:** Don't change every device just because the screen is red.

**DOTTI:** Choose a pool that excludes the gateway and other reserved addresses.

**PIP:** The backup finally works, and the client has an address. Miracles happen.

### Scene `L08-S07`

**KORI:** I remember you helping, but not being in the Training Grounds. I remember a red room. Was that real?

**STUDENT:** You're not the first to forget.

**STUDENT:** Who decided the memories should work this way?

**SIGNAL:** Creator record currently locked.

**SIGNAL:** L08 COMPLETE.

## L09

### Scene `L09-S01`

**PIP:** That device isn't on our inventory!

**SWI:** Investigate the policy before disconnecting an authorized user.

**SWI:** Networks protect confidentiality, integrity and availability. One port-security control can limit which MAC addresses are permitted on a switch port.

**SWI:** First select an access port: switchport mode access. Then enable and configure port security.

**SWI:** You need to recognize these names and why defenses exist; this game doesn't teach attack execution or configure DAI.

### Scene `L09-S02`

**SWI:** A WLAN is a Wireless Local Area Network. An access point (AP) provides a wireless link for compatible clients; a wireless router combines WLAN with routing features in many smaller networks.

**SWI:** The SSID is the WLAN's name. The security setting helps determine how authorized clients authenticate and protect their traffic.

**SWI:** A Wireless LAN Controller (WLC) can manage compatible APs. It is a controller, not a radio. Watch this short *guided demonstration* of one WLAN and connected AP; the WLC itself is not graded.

**HANDBOOK:** IEEE 802.11 standards, Wi-Fi bands and channel planning appear on one awareness card; no graded channel plan or simulated radio physics. PLAYER — HANDBOOK CONTRAST CARD OPENED: switch versus router versus AP versus WLC.

**HONEST LIMIT:** Official Ch13 uses *Implement WLAN using wireless router and WLC*; full WLC implementation is Thin here, pending adviser approval.

### Scene `L09-S03`

**SWI:** Enforce the policy without disconnecting legitimate workstations.

**PIP:** I didn't touch the suspicious computer. That's progress.

### Scene `L09-S04`

**STUDENT:** I've repaired everything you ask. Every time I come back, another part of this world disappears. Maybe I'm just wasting everyone's time.

**SIGNAL:** The last mission passed all required validation. The new event is outside that mission's known fault pool.

**STUDENT:** That doesn't help the people in those buildings. Why me? What if I can't fix the real problem?

**PIP:** You don't have to know the answer to everything. On my first day, I couldn't even deliver a frame. You taught me to check what I know and fix one thing at a time.

**STUDENT:** You don't remember the Training Grounds.

**PIP:** I don't. But I remember you stayed when people needed help. That's enough for me.

**STUDENT:** ...Thanks, Pip.

## L10

### Scene `L10-S01`

**ROUX:** The path on the board is a plan; the route table must still make it real.

**STUDENT:** Some of those windows have been dark for years?

**ROUX:** The old archive needs network paths through all three buildings. We cannot restore its records until traffic can reach it and return.

**PIP:** The far building looks like it stopped receiving mail.

**KORI:** My route map ends at the second building. Which is... less than ideal.

**ROUX:** Here is the *topology*, not a magic route generator. Building A: 192.168.10.0/24; B: 192.168.20.0/24; C: 192.168.30.0/24. R1 connects A to R2 over 10.0.12.0/30; R2 connects B, R1 and R3; R3 connects C to R2 over 10.0.23.0/30.

**ROUX:** A router knows its directly connected networks when interfaces are configured and up. Other networks require learned or configured routing information. We will use static routes, not dynamic routing protocols.

### Scene `L10-S02`

**ROUX:** A routing table tells a router how to reach destination networks. For directly connected networks, the router can know routes from active interfaces. For remote ones, we can configure a static route.

**ROUX:** A route entry gives a destination prefix and an appropriate next hop or outgoing interface. A default route is a fallback when no more-specific matching destination exists.

**ROUX:** show ip route displays known routes. C commonly denotes connected, L a local address route on supported IOS, and S a static route. Actual model output must be verified." [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE]

**HANDBOOK ONLY:** administrative distance, floating static routes, backup-route failover, detailed route-code metrics; no false floating route through the same next hop, no scored question.

### Scene `L10-S03`

**KORI:** I can reach Building C. That means the ping must succeed.

**ROUX:** Does Building C know the return path?

**ROUX:** A ping echo reply is another packet, traveling back. A route in one direction isn't enough.

**SIGNAL:** Check physical interfaces using show ip interface brief, routes using show ip route, and actual reachability with PC Command Prompt ping and tracert, or router privileged EXEC ping and traceroute.

**SIGNAL:** The operating system's ipconfig /all shows the PC's configured gateway, not the router's entire routing table.

### Scene `L10-S04`

**ROUX:** Read destinations and neighbors. Do not blindly put a default route everywhere.

**KORI:** Building C reached! Even my return trip has directions.

### Scene `L10-S05`

**STUDENT:** That sounds like the Engineer.

**ROUX:** It is. The recording is years old, though.

## L11

### Scene `L11-S01`

**ROUX:** IPv4 routing is restored, but some services use IPv6 addresses. This time the destinations are IPv6 prefixes.

**ROUX:** Enable IPv6 forwarding on the router with global ipv6 unicast-routing, then configure the proper IPv6 interface address. An IPv6 static route starts with ipv6 route, then the destination prefix and next hop or appropriate interface.

**ROUX:** For a link-local next-hop like fe80::..., the appropriate outgoing interface is commonly required in the IOS route command. Verify platform-specific syntax and interface requirements: [VERIFY IN PACKET TRACER / CISCO IOS REFERENCE].

### Scene `L11-S02`

**DOTTI:** Building B clients are asking for addresses. The DHCP service is on a router in Building A. Stop looking for a DHCP pool on the DNS server!

**STUDENT:** Different departments. I remember.

**DOTTI:** A DHCPv4 pool is a defined IPv4 subnet with possible leases; it can provide a default gateway and DNS server address. Exclusions keep statically assigned addresses out of the eligible pool.

**DOTTI:** A client's first DHCPv4 discovery commonly uses a local broadcast. If the client is in Building B but the router with DHCP service is elsewhere, the client-facing R2 interface can use ip helper-address to relay requests to the reachable server's IPv4 address.

**WORLD OBSERVATION:** SIGNAL gives feedback about what the configured network actually did; the learner can retry with the device controls.

**DOTTI:** This is configured on the receiving interface, not arbitrarily on every router.

### Scene `L11-S03`

**MIRA:** Please tell me you've come to configure a name and not another address pool.

**STUDENT:** A name. I know the difference.

**MIRA:** DNS, Domain Name System, uses records. An A record associates a name with IPv4; an AAAA record associates a name with IPv6. The PC must know a DNS server address—possibly given by DHCP—before it can query this service.

**MIRA:** What if pinging the IP works, but nslookup fails? Where should you investigate first?

**PLAYER CHOICE:** DNS service/record or physical cable?

**MIRA:** Good: you used a diagnostic difference. That's the L06 troubleshooting method.

### Scene `L11-S04`

**DOTTI:** Address allocation complete.

**MIRA:** Name resolution complete.

**ROUX:** IPv6 path verified.

### Scene `L11-S05`

**STUDENT:** So Cael tried to make the Roleforge optional?

## L12

### Scene `L12-S01`

**PIP:** That's the Engineer! They've come back!

**CAEL:** I governed a world where each citizen was assigned one job. I came to believe choice matters more than an unchangeable tag. I tried to alter the Registry to give people that choice.

**CAEL:** Something else entered the system. It altered records and damaged communication. I could not fully stop it. I leave a small, protected authority token for an operator who can examine networks and choose the right repair. The token is not an automatic solution.

**CAEL:** If someone arrived from beyond our Registry, you may have an opportunity that our predetermined roles cannot supply. I'm sorry for the burden, and grateful for whatever help you've given.

**STUDENT:** He was expecting someone from outside.

**ROUX:** The authorization gives access. The knowledge is yours.

### Scene `L12-S02`

**SHADE:** You repaired my broken links. Found the Engineer's words. Still you defend the Registry that denied its people a choice.

**STUDENT:** Changing the system is different from destroying everybody's connections.

**SHADE:** You aren't from here. What would you know?

**STUDENT:** I've met the people who depend on those connections.

**SHADE:** Then prove it. Restore the world while its old rules collapse.

**STUDENT:** I know the method. Observe. Hypothesis. Test. Fix. Verify.

### Scene `L12-S03`

**DHCP:** R2 STAFF-facing subinterface has a missing/wrong ip helper-address pointing to R1; (6)

**DNS:** Server S-C A record for archive.netvrse.test points to the wrong IPv4 address (server GUI, NOT IOS). Only one authored, prevalidated variant of the full fault set is activated in a run; the master fault pool may offer alternative versions of these families, but never procedural faults. The player must observe the symptom and choose the appropriate tests before repair; these descriptions belong to the author/tester sheet, not visible in the student HUD.

**SWI:** Start with symptoms. A link LED, VLAN table and trunk state tell different stories.

**ROUX:** If IP traffic fails between buildings, inspect interface state, source gateway, route table and return path.

**DOTTI:** A DHCP lease can fail because of pool contents, exclusions or relay reachability.

**MIRA:** A DNS result can fail while direct IP reachability succeeds. Test both separately.

**SIGNAL:** Recall L06: bottom-up starts at cable/interface; top-down starts at the application symptom; divide-and-conquer tests something midway such as ping to a gateway. Each follows symptom → hypothesis → test → conclusion.

**WORLD OBSERVATION:** SIGNAL gives feedback about what the configured network actually did; the learner can retry with the device controls.

**SIGNAL:** Your choice of diagnostic approach is recorded, not automatically judged wrong if it leads logically to a valid test.

**SWI:** Local switching restored.

**ROUX:** Forward and return routing verified.

**DOTTI:** DHCP allocation verified.

**MIRA:** DNS queries resolve.

**KORI:** Delivery confirmed.

**PIP:** We actually did it!

### Scene `L12-S04`

**STUDENT:** Shade... is Cael?

**ROUX:** That cannot be.

**SHADE:** I remember wanting choice. I built the override. Then a voice inside the system promised control. I used the power—and lost the reason.

**STUDENT:** The Drift used your authority to damage the networks. You recorded the warning before losing yourself.

**SHADE:** Did I?

**SIGNAL:** Restoration isolated the corrupted control path. Cael's identity record is no longer held by the corrupted state.

**CAEL:** I thought forced roles were wrong. Then I let something else force my choices.

**STUDENT:** You can rebuild the Registry without destroying the connections everyone needs.

**CAEL:** If they'll let me help.

**PIP:** First you have to apologize. Then you can help me fix my delivery backlog. It's enormous.

**CAEL:** That sounds fair.

## Shared Introduction

### Scene `INTRO`

**STORY QUESTION:** Why did the router reject that configuration command?

**ROUX:** The console has work areas, like a lobby, a supervisor room, and a specific equipment cabinet.

**SIGNAL:** In IOS, > is user EXEC, # privileged EXEC, (config)# global configuration and (config-if)# interface configuration. Commands are accepted only in suitable modes.

## Endings

### Scene `END-S01`

**PIP:** When you arrived, you didn't know what a network was.

**STUDENT:** I was having a very long day.

**KORI:** Now you've repaired three buildings, which is more than my delivery record predicted.

**SWI:** The prediction was not well supported by evidence.

**KORI:** Somebody take away that woman's spreadsheets.

**MIRA:** She is a Switch Operator, not a spreadsheet. Please use the directory.

**DOTTI:** At least the address and DNS offices are receiving the right requests now.

**ROUX:** You made decisions by inspecting facts, not just following a prompt. That matters.

**CAEL:** NetVRse's roles helped people contribute, but the old Registry never asked if they wanted a different future. We'll change that. I cannot be the only person responsible for the network again.

**STUDENT:** What happens now?

**CAEL:** You may choose to remain and become our next Network Engineer, with others sharing responsibility. Or go home. The Registry will honor either choice.

### Scene `END-S02`

**STUDENT:** I'll stay. Somebody has to keep these networks working.

**PIP:** Seriously? Then I demand a promotion.

**STUDENT:** To?

**PIP:** Courier with access to router maps.

**ROUX:** First learn the difference between a destination network and a next hop.

**PIP:** I knew he'd say that.

**CAEL:** Then I offer you the new role—but it is your choice, not an assignment. Learn what you don't know, and let others question your decisions.

**STUDENT:** My first day and I get an office?

**SIGNAL:** Unknown external connection request received.

**STUDENT:** From where?

**SIGNAL:** A new message has arrived." Cut to black and credits.

### Scene `END-S03`

**STUDENT:** I want to go home. I still have a networking class to finish.

**PIP:** ...Fair. For the record, you're the best unassigned person I've met.

**STUDENT:** I'm the only one.

**PIP:** Still counts.

**CAEL:** You did more than restore the links. You helped us remember what the network is for: people communicating and choosing what matters to them. Thank you.

**STUDENT:** Finally, a route I don't have to configure.

**SIGNAL:** The return connection is a story mechanism. It does not represent a real routed Internet link.

**STUDENT:** Still teaching me until the last second.

**STUDENT:** One minute? That felt like a whole semester.

**STUDENT:** ...SIGNAL?

### Scene `END-S04`

**SAVE:** At the end of each session, store a lightweight checkpoint automatically (offline JSON: PROPOSED). After each stage, show a short story chapter completion animation and list the working network evidence, never a work-based score summary. Only Do It Yourself missions have numeric scores and stars, derived from validated network-state criteria.

**RESEARCH:** If thesis methodology requires evidence of learning, obtain adviser approval and assess outside the game. No in-game or hidden questionnaire instrumentation.

---

# 2. SIGNAL and guided teaching source

The following source files contain every SIGNAL line, Pip/Swi/Kori/Roux/Dotti/Mira teaching line, action gate, expected result, validation condition, command explanation, and packet lesson entry used by the current runtime.

## `src/engine/l01Dialogue.ts`

```ts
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

```

## `src/engine/teachingConversation.ts`

```ts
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

```

## `src/engine/lessonMeaning.ts`

```ts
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

```

## `src/engine/solutionGuide.ts`

```ts
import { makeScenario } from './scenarios';
import { linkUp, type Network } from './network';
export interface LabStep {
  id: string;
  device: string;
  action: string;
  why: string;
  expected: string;
  valid: (n: Network) => boolean;
}
const equal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
export function solutionGuide(level: string, current?: Network): LabStep[] {
  const gold = makeScenario(level, true),
    initial = makeScenario(level),
    steps: LabStep[] = [];
  const add = (
    device: string,
    id: string,
    action: string,
    why: string,
    expected: string,
    valid: LabStep['valid'],
  ) => steps.push({ device, id: `${level}:${device}:${id}`, action, why, expected, valid });
  for (const c of gold.cables) {
    if (!c.a || !c.b) continue;
    const a = c.a,
      b = c.b;
    add(
      a.device,
      `cable:${a.port}:${b.device}:${b.port}`,
      `Open Cable Inventory. Take an Ethernet cable. Select ${a.device}, attach ${a.port}; select ${b.device}, attach ${b.port}. If a wrong cable occupies either socket, detach that connector in Link Inspector first.`,
      'Both endpoints need an enabled physical path before frames can travel.',
      'Link Inspector reports an active link between these exact endpoints.',
      (n) =>
        n.cables.some(
          (x) => linkUp(n, x) && ((equal(x.a, a) && equal(x.b, b)) || (equal(x.a, b) && equal(x.b, a))),
        ),
    );
  }
  for (const d of gold.devices) {
    const old = initial.devices.find((x) => x.id === d.id)!;
    const actual = current?.devices.find((x) => x.id === d.id);
    const find = (n: Network) => n.devices.find((x) => x.id === d.id);
    for (const p of d.ports) {
      if (
        equal(
          p,
          old.ports.find((x) => x.id === p.id),
        ) &&
        (!current ||
          equal(
            p,
            actual?.ports.find((x) => x.id === p.id),
          ))
      )
        continue;
      const values = `IPv4 ${p.ip || '(empty)'}, mask ${p.mask}, IPv6 ${p.ipv6 || '(empty)'}, IPv6 prefix ${p.prefix6}, enabled ${p.enabled}, mode ${p.mode}, VLAN ${p.vlan}, allowed VLANs ${p.allowed.join(',')}, native VLAN ${p.native}, helper ${p.helper || '(empty)'}, channel ${p.channel}, secure MAC ${p.secure || '(empty)'}`;
      add(
        d.id,
        `port:${p.id}`,
        `Click ${d.id} → config → expand ${p.id}. Set ${values}. Click Apply interface settings. ${p.parent ? `If the subinterface is missing, open Terminal and execute enable, configure terminal, interface ${p.id}, encapsulation dot1Q ${p.vlan}, end, each separately, then return to config.` : ''}`,
        'An interface has its own addressing, administrative state and VLAN policy. The mask identifies local IPv4 destinations; a helper forwards DHCP requests to the named server.',
        'The interface displays the specified settings; later diagnostics verify the path.',
        (n) =>
          equal(
            find(n)?.ports.find((x) => x.id === p.id),
            p,
          ),
      );
    }
    if (d.kind === 'router' || d.kind === 'switch') {
      const commands = [
        'enable',
        'configure terminal',
        `hostname ${d.hostname}`,
        ...(d.secret ? [`enable secret ${d.secret}`] : []),
        ...(d.ssh ? ['ip ssh version 2'] : []),
        'end',
      ];
      add(
        d.id,
        'identity',
        `Click ${d.id} → Terminal. Execute each command separately:\n${commands.join('\n')}\nThe > prompt is user EXEC, # is privileged EXEC, and (config)# accepts settings.`,
        'A hostname identifies the device; an enable secret protects privileged access. Classroom examples are not production password recommendations.',
        'The prompt uses the required hostname and the configuration contains the required secret/SSH setting.',
        (n) =>
          find(n)?.hostname === d.hostname &&
          (!d.secret || find(n)?.secret === d.secret) &&
          (!d.ssh || !!find(n)?.ssh),
      );
    }
    if (
      d.gateway !== old.gateway ||
      d.dns !== old.dns ||
      (current && (d.gateway !== actual?.gateway || d.dns !== actual?.dns))
    )
      add(
        d.id,
        'host',
        `Click ${d.id} → config → Host settings. Set Default gateway to ${d.gateway || '(empty)'} and DNS server to ${d.dns || '(empty)'}. Click Apply host settings.`,
        'The gateway reaches other networks; DNS resolves names. These fields serve different purposes.',
        'Host settings show the specified gateway and DNS server.',
        (n) => find(n)?.gateway === d.gateway && find(n)?.dns === d.dns,
      );
    for (const r of d.routes)
      if (!old.routes.some((x) => equal(x, r)) || (current && !actual?.routes.some((x) => equal(x, r))))
        add(
          d.id,
          `route:${r.network}`,
          `Click ${d.id} → Terminal. Execute separately: end; configure terminal; ip route ${r.network} ${r.mask} ${r.via}; end; show ip route. If the prompt is >, execute enable first.`,
          'A route matches a destination prefix and supplies a next hop. Replies need their own route.',
          'show ip route includes this destination and next hop.',
          (n) => !!find(n)?.routes.some((x) => equal(x, r)),
        );
    for (const r of d.routes6)
      if (!old.routes6.some((x) => equal(x, r)) || (current && !actual?.routes6.some((x) => equal(x, r))))
        add(
          d.id,
          `route6:${r.network}`,
          `Click ${d.id} → Terminal. Execute enable, configure terminal, ipv6 route ${r.network}/${r.mask} ${r.via}, end, show ipv6 route separately.`,
          'IPv6 needs IPv6 routes; IPv4 routes do not provide them.',
          'The IPv6 routing table includes the prefix and next hop.',
          (n) => !!find(n)?.routes6.some((x) => equal(x, r)),
        );
    if (d.pool && (!equal(d.pool, old.pool) || (current && !equal(d.pool, actual?.pool)))) {
      const pool = d.pool;
      add(
        d.id,
        'pool',
        `Click ${d.id} → Terminal. Execute separately:\nenable\nconfigure terminal\n${pool.excluded.map((ip) => `ip dhcp excluded-address ${ip}`).join('\n')}\nip dhcp pool NETVRSE\nnetwork ${pool.network} ${pool.mask}\ndefault-router ${pool.gateway}\ndns-server ${pool.dns}\nend\nshow ip dhcp pool`,
        'DHCP allocates addresses and supplies gateway/DNS settings. Exclusions reserve addresses that must not be leased.',
        'Pool fields match the work order. Actual leases are obtained separately.',
        (n) => {
          const p = find(n)?.pool;
          return (
            !!p &&
            p.network === pool.network &&
            p.mask === pool.mask &&
            p.gateway === pool.gateway &&
            p.dns === pool.dns &&
            pool.excluded.every((ip) => p.excluded.includes(ip))
          );
        },
      );
    }
    for (const [name, ip] of Object.entries(d.records))
      if (old.records[name] !== ip || (current && actual?.records[name] !== ip))
        add(
          d.id,
          `dns:${name}`,
          `Click ${d.id} → services. Enter Record name ${name} and IPv4 address ${ip}; click Save A record.`,
          'DNS translates a readable name into an address; it cannot fix a failed IP path.',
          'The A-record list contains this exact mapping.',
          (n) => find(n)?.records[name] === ip,
        );
    if (d.http !== old.http || (current && d.http !== actual?.http))
      add(
        d.id,
        'http',
        `Click ${d.id} → services. Set HTTP service enabled to ${d.http}.`,
        'HTTP must be running for a web request to succeed even when ping works.',
        'The HTTP service checkbox has the requested state.',
        (n) => find(n)?.http === d.http,
      );
    if (
      d.ssid !== old.ssid ||
      d.password !== old.password ||
      (current && (d.ssid !== actual?.ssid || d.password !== actual?.password))
    )
      add(
        d.id,
        'wireless',
        `Click ${d.id} → services → wireless settings. Set SSID ${d.ssid} and security key ${d.password}. Apply the settings.`,
        'The wireless client needs the authorized network name and matching key.',
        'The configured SSID and key match.',
        (n) => find(n)?.ssid === d.ssid && find(n)?.password === d.password,
      );
    if (d.saved && (d.kind === 'router' || d.kind === 'switch'))
      add(
        d.id,
        'save',
        `Click ${d.id} → Terminal. Execute end, then copy running-config startup-config. If currently at >, execute enable first.`,
        'Running settings are active now; startup settings are their saved copy. Save again after later edits.',
        'The console reports Startup configuration saved.',
        (n) => !!find(n)?.saved,
      );
  }
  if (gold.allocations)
    add(
      'Work Order Board',
      'subnets',
      `Open Work Order Board → Allocation desk. Enter these rows and apply:\n${gold.allocations.map((a) => `${a.name}: ${a.network} mask ${a.mask}, ${a.hosts} hosts`).join('\n')}`,
      'Aligned non-overlapping blocks reserve sufficient host space without wasting an unnecessarily large block.',
      'All allocation rows match the worked solution.',
      (n) => equal(n.allocations, gold.allocations),
    );
  return steps;
}
export function exactSolution(level: string, n: Network) {
  if (level === 'L00')
    return 'Use the conversation Next and Previous buttons, minimize and restore the conversation. Use the movement/teleport controller. Grip the training cube, then grip again to place it. Select PC-01 and Inspect socket ETH0. In PC-01 Terminal execute hostname. Open Tool Tablet and Handbook. Take an Ethernet cable from Cable Inventory: attach PC-01 ETH0 and SW-01 ETH1. Open Link Inspector, detach one end, then attach it again. Request a SIGNAL hint. Open Pause and Save checkpoint. Each operation must actually be performed; reading this hint does not mark it complete.';
  const steps = solutionGuide(level).filter((s) => !s.valid(n));
  const gold = makeScenario(level, true),
    verification: string[] = [];
  for (const d of gold.devices.filter((d) => d.kind === 'pc')) {
    for (const target of gold.devices.filter((t) => t.id !== d.id && t.ports.some((p) => p.ip))) {
      const ip = target.ports.find((p) => p.ip)!.ip;
      verification.push(
        `${d.id} → Terminal: execute ping ${ip}, then tracert ${ip}. Verify a successful reply and inspect the route.`,
      );
    }
  }
  if (['L08', 'L11', 'L12'].includes(level))
    verification.unshift(
      `${level === 'L08' ? 'PC-01' : 'B-01'} → Terminal: execute ipconfig /renew, then ipconfig /all. Verify a lease, gateway and DNS server after the DHCP pool and relay are repaired.`,
    );
  for (const w of gold.wireless || [])
    verification.unshift(
      `${w.router} → services: set SSID ${w.ssid} and key ${w.password}, Apply router settings. ${w.client} → services: enter the same SSID and key and click Associate client.`,
    );
  if (gold.devices.some((d) => d.kind === 'server'))
    verification.push(
      'Use a client → diagnostics → web lookup for archive.netvrse.test; verify DNS resolves to the configured server and HTTP 200 is returned.',
    );
  return (
    (steps
      .map((s, i) => `${i + 1}. ${s.device}\n${s.action}\nWhy: ${s.why}\nVerify: ${s.expected}`)
      .join('\n\n') ||
      'The configuration checks in this guide pass. Run the required communication diagnostics, renew required DHCP leases with ipconfig /renew, resolve archive.netvrse.test in the device diagnostics, verify HTTP, and complete any required incident report using observed results.') +
    '\n\nRequired verification actions:\n' +
    verification.join('\n')
  );
}

```

## `src/engine/taskHints.ts`

```ts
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

```

---

# 3. Professor Demo and Freeplay source

These files contain the full-course captions, objectives, level transition text, Freeplay showcase descriptions, and real demonstration step text.

## `src/engine/courseDemo.ts`

```tsx
import { create } from 'zustand';
import { useGame } from '../store';
import { useDemo } from './demo';
import { cancelTransition } from '../opening';

export const COURSE_LEVELS = ['L00', 'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12'];
export type CoursePhase = 'levels' | 'freeplay' | 'complete';
export const freeplayShowcase = [
  { caption: 'FREEPLAY: explore the network map and inspect the topology.', objective: 'See every device and connection without a scored work order.', panel: 'map' },
  { caption: 'FREEPLAY: open Cable Inventory and choose the cable you want to place.', objective: 'Practice selecting cable types and connecting real sockets.', panel: 'inventory' },
  { caption: 'FREEPLAY: open Link Inspector and repair or inspect a live link.', objective: 'Verify both endpoints and LINK UP status.', panel: 'links' },
  { caption: 'FREEPLAY: open the Device Inspector, Terminal and Command Generator.', objective: 'Practice the same configuration tools used in the lessons.', panel: 'device' },
  { caption: 'FREEPLAY: open Send PDU / Simulation and watch the packet journey.', objective: 'Replay request/reply events and inspect the TCP/IP and OSI layer map.', panel: 'pdu' },
  { caption: 'FREEPLAY: use the server rack to place and reposition networking devices.', objective: 'Experiment without changing student campaign progress.', panel: 'tablet' },
] as const;
interface CourseDemoState {
  active: boolean;
  phase: CoursePhase;
  levelIndex: number;
  freeplayIndex: number;
  running: boolean;
  caption: string;
  objective: string;
  completedLevels: string[];
  start: () => void;
  nextStep: () => void;
  play: () => void;
  pause: () => void;
  restart: () => void;
  skipLevel: () => void;
  exit: () => void;
  advanceLevel: () => void;
  advanceFreeplay: () => void;
}
const levelCaption = (level: string) => `PROFESSOR DEMO ${level}: watch the real device actions, dialogue explanation, validation result and packet evidence before the student attempts a fresh work order.`;
export const useCourseDemo = create<CourseDemoState>((set, get) => ({
  active: false,
  phase: 'levels',
  levelIndex: 0,
  freeplayIndex: 0,
  running: false,
  caption: '',
  objective: '',
  completedLevels: [],
  start: () => {
    useDemo.getState().pause();
    useGame.getState().start('professor', COURSE_LEVELS[0]);
    set({ active: true, phase: 'levels', levelIndex: 0, freeplayIndex: 0, running: false, completedLevels: [], caption: levelCaption('L00'), objective: 'Orientation: learn movement, controller input, inspection, tools and physical evidence.' });
    setTimeout(() => useDemo.getState().start(), 250);
  },
  nextStep: () => {
    const c = get();
    if (!c.active) return;
    if (c.phase === 'levels') {
      const d = useDemo.getState();
      if (d.status === 'complete') c.advanceLevel();
      else d.next();
    } else if (c.phase === 'freeplay') c.advanceFreeplay();
  },
  play: () => {
    const c = get();
    if (!c.active) return;
    if (c.phase === 'levels') {
      set({ running: true });
      if (useDemo.getState().status === 'complete') c.advanceLevel();
      else useDemo.getState().play();
    } else if (c.phase === 'freeplay') set({ running: true });
  },
  pause: () => {
    cancelTransition();
    useDemo.getState().pause();
    set({ running: false });
  },
  restart: () => {
    get().start();
  },
  skipLevel: () => {
    if (get().phase !== 'levels') return;
    cancelTransition();
    useDemo.getState().skip();
    get().advanceLevel();
  },
  advanceLevel: () => {
    const next = get().levelIndex + 1;
    const wasRunning = get().running;
    const finished = COURSE_LEVELS[get().levelIndex];
    const completedLevels = get().completedLevels.includes(finished) ? get().completedLevels : [...get().completedLevels, finished];
    useDemo.getState().pause();
    if (next >= COURSE_LEVELS.length) {
      useGame.getState().start('freeplay', 'L00');
      set({ phase: 'freeplay', levelIndex: COURSE_LEVELS.length - 1, freeplayIndex: 0, running: wasRunning, completedLevels, caption: freeplayShowcase[0].caption, objective: freeplayShowcase[0].objective });
      useGame.getState().open(freeplayShowcase[0].panel);
      return;
    }
    const level = COURSE_LEVELS[next];
    useGame.getState().start('professor', level);
    set({ levelIndex: next, running: wasRunning, completedLevels, caption: levelCaption(level), objective: `Level ${level}: watch the new concept, guided device actions, packet journey and final validation.` });
    setTimeout(() => {
      useDemo.getState().start();
      if (get().running) useDemo.getState().play();
    }, 250);
  },
  advanceFreeplay: () => {
    const next = get().freeplayIndex + 1;
    if (next >= freeplayShowcase.length) {
      set({ phase: 'complete', running: false, caption: 'FULL COURSE DEMO COMPLETE: the professor has seen every level flow and the Freeplay toolkit.', objective: 'Use Restart to watch again or Exit Demo to return to the home menu.' });
      return;
    }
    const item = freeplayShowcase[next];
    set({ freeplayIndex: next, caption: item.caption, objective: item.objective });
    if (item.panel === 'device') {
      const first = useGame.getState().network.devices[0];
      if (first) useGame.setState({ selected: first.id });
    }
    useGame.getState().open(item.panel);
  },
  exit: () => {
    cancelTransition();
    useDemo.getState().pause();
    set({ active: false, running: false, phase: 'levels' });
    useGame.setState({ screen: 'menu', panel: null, dialogue: false });
  },
}));

```

## `src/components/CourseDemoOverlay.tsx`

```tsx
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useCourseDemo, COURSE_LEVELS, freeplayShowcase } from '../engine/courseDemo';
import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { LearningText } from './LearningText';
export function CourseDemoOverlay() {
  const c = useCourseDemo(), d = useDemo(), s = useGame();
  const [rect, setRect] = useState({ x: 24, y: 72, width: 680, height: 560 });
  const interaction = useRef<{ kind: 'drag' | 'resize'; startX: number; startY: number; x: number; y: number; width: number; height: number } | null>(null);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const start = interaction.current;
      if (!start) return;
      if (start.kind === 'drag') {
        setRect(current => ({ ...current, x: Math.max(8, Math.min(window.innerWidth - current.width - 8, start.x + event.clientX - start.startX)), y: Math.max(8, Math.min(window.innerHeight - current.height - 8, start.y + event.clientY - start.startY)) }));
      } else {
        setRect(current => ({ ...current, width: Math.max(380, Math.min(window.innerWidth - current.x - 8, start.width + event.clientX - start.startX)), height: Math.max(300, Math.min(window.innerHeight - current.y - 8, start.height + event.clientY - start.startY)) }));
      }
    };
    const stop = () => { interaction.current = null; };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', stop); };
  }, []);
  useEffect(() => {
    if (!c.active || !c.running) return;
    const timer = window.setInterval(() => {
      if (c.phase === 'levels' && useDemo.getState().status === 'complete') c.advanceLevel();
      else if (c.phase === 'freeplay') c.advanceFreeplay();
    }, c.phase === 'freeplay' ? 3800 : 1900);
    return () => window.clearInterval(timer);
  }, [c.active, c.running, c.phase, c.advanceLevel, c.advanceFreeplay]);
  if (!c.active) return null;
  const currentLevel = c.phase === 'levels' ? COURSE_LEVELS[c.levelIndex] : 'FREEPLAY';
  const isComplete = c.phase === 'complete';
  const demoStep = d.steps[Math.min(Math.max(d.index, 0), Math.max(d.steps.length - 1, 0))];
  const beginMove = (event: ReactPointerEvent<HTMLElement>, kind: 'drag' | 'resize') => {
    if (kind === 'drag' && (event.target as HTMLElement).closest('button')) return;
    interaction.current = { kind, startX: event.clientX, startY: event.clientY, ...rect };
    event.preventDefault();
  };
  return (
    <aside className="course-demo-overlay" style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }} aria-label="Full course professor demonstration">
      <header className="course-demo-drag-handle" onPointerDown={event => beginMove(event, 'drag')}>
        <div><span>PROFESSOR FULL-COURSE DEMO</span><h2>{currentLevel} {c.phase === 'levels' ? `· ${c.levelIndex + 1} of ${COURSE_LEVELS.length}` : ''}</h2></div>
        <button aria-label="Exit full course demo" onClick={c.exit}>×</button>
      </header>
      <div className="course-demo-caption" role="status"><b>CAPTION</b><LearningText text={c.caption} /></div>
      <div className="course-demo-objective"><b>OBJECTIVE</b><p>{c.objective}</p></div>
      {c.phase === 'levels' && d.steps.length > 0 && <p className="course-demo-step">{d.status === 'complete' ? 'Level demonstration complete. Next will stitch into the following level.' : `Step ${Math.min(d.index + 1, d.steps.length)} of ${d.steps.length}: ${d.label || d.steps[d.index]?.label}`}</p>}
      {c.phase === 'levels' && demoStep && <section className="course-demo-action"><b>WHAT IS HAPPENING NOW</b><h3>{demoStep.label}</h3><LearningText text={demoStep.explanation} /><small>{d.result || 'The next action is ready.'}</small></section>}
      {c.phase === 'freeplay' && <p className="course-demo-step">Freeplay showcase {Math.min(c.freeplayIndex + 1, freeplayShowcase.length)} of {freeplayShowcase.length}</p>}
      <section className="course-demo-controls">
        <button onClick={c.play} disabled={c.running || isComplete}>▶ Play All</button>
        <button onClick={c.pause} disabled={!c.running}>Ⅱ Pause</button>
        <button onClick={c.nextStep} disabled={c.running || isComplete}>Next Step →</button>
        {c.phase === 'levels' && <button onClick={c.skipLevel} disabled={c.running || isComplete}>Skip Level</button>}
        <button onClick={c.restart}>Restart Demo</button>
      </section>
      <section className="course-demo-coverage" aria-label="Course demo coverage"><b>DEMO COVERAGE</b><span>{c.completedLevels.length} of {COURSE_LEVELS.length} levels presented</span><div>{COURSE_LEVELS.map((level, index) => <i key={level} className={c.completedLevels.includes(level) ? 'done' : index === c.levelIndex && c.phase === 'levels' ? 'current' : ''}>{level}</i>)}</div></section>
      <details open className="course-demo-controls-help"><summary>Meta Quest 2 and keyboard controls used</summary><ul><li><b>Quest controller:</b> trigger selects UI; thumbstick moves or teleports; grip grabs cables/devices; A/primary button confirms; B/secondary button backs out or pauses.</li><li><b>Desktop keyboard:</b> WASD moves, mouse aims, E interacts, Tab opens Tool Tablet, Enter advances dialogue, Escape opens Pause.</li><li><b>Professor pacing:</b> Play All runs the stitched course; Pause freezes it; Next Step performs one real demonstration action; captions remain visible.</li></ul></details>
      {isComplete && <p className="course-demo-complete">All levels and the Freeplay showcase have been demonstrated. The student campaign and scores were not changed.</p>}
      {s.notice && <small className="course-demo-notice">{s.notice}</small>}
      <span className="course-demo-resize-handle" onPointerDown={event => beginMove(event, 'resize')} aria-label="Resize professor demo window" />
    </aside>
  );
}

```

## `src/engine/demo.ts`

```tsx
import { useWindows, withDemoWindows } from '../windows';
import {
  captureCheckpoint,
  restoreCheckpoint,
  configurationFingerprint,
  checkpointResult,
  type Checkpoint,
} from './demoCheckpoint';
import { explainAction } from './demoTeaching';
import { create } from 'zustand';
import { useOpening } from '../opening';
import { useGame } from '../store';
import { makeScenario } from './scenarios';
import { clone, getDevice, ping, requestLease, resolve, type Network } from './network';
export type Step = {
  id: string;
  label: string;
  explanation: string;
  speaker: string;
  target?: { device?: string; port?: string; control?: string };
  run: () => void;
};
export function plan(level: string): Step[] {
  const steps: Step[] = [];
  const add = (label: string, run: () => void, target?: Step['target']) => {
    const device = makeScenario(level, true).devices.find((d) => label.includes(d.id));
    steps.push({
      id: `${level}-DEMO-${steps.length + 1}`,
      label,
      run: () => withDemoWindows(run),
      explanation: explainAction(label, level),
      speaker: /DNS|records|resolve/i.test(label)
        ? 'MIRA'
        : /DHCP|lease|pool/i.test(label)
          ? 'DOTTI'
          : ['L03', 'L04', 'L10', 'L12'].includes(level)
            ? 'ROUX'
            : level === 'L00'
              ? 'SIGNAL'
              : 'SWI',
      target: target || { device: device?.id, port: device?.ports.find((p) => label.includes(p.id))?.id },
    });
  };
  const addCommand = (id: string, cmd: string) => {
    const prefixes: Record<string, string> = {
      'ip address ': 'address',
      'ip route ': 'route',
      'ipv6 route ': 'ipv6 route',
      'ip helper-address ': 'helper',
      'hostname ': 'hostname',
      'enable secret ': 'enable secret',
      'interface ': 'interface',
      'ping ': 'ping',
      'tracert ': 'tracert',
    };
    const prefix = Object.keys(prefixes).find((p) => cmd.startsWith(p));
    const template = prefix ? prefixes[prefix] : cmd === 'copy running-config startup-config' ? 'save' : cmd,
      value = prefix ? cmd.slice(prefix.length) : '';
    add(
      `Select ${cmd} in ${id} Command Generator`,
      () => {
        useWindows.setState({
          generators: { ...useWindows.getState().generators, [id]: { template, value } },
        });
        useWindows.getState().open('device', id, 'generator');
      },
      { device: id, control: 'generator' },
    );
    add(
      `Copy ${cmd} to ${id} terminal`,
      () => {
        useWindows.setState({ drafts: { ...useWindows.getState().drafts, [id]: cmd } });
        useWindows.getState().open('device', id, 'terminal');
      },
      { device: id, control: 'copy' },
    );
    add(
      `Execute ${id}: ${cmd}`,
      () => {
        useGame.setState({ selected: id });
        g().command(cmd);
        useWindows.getState().open('device', id, 'terminal');
      },
      { device: id, control: 'execute' },
    );
  };

  const g = () => useGame.getState();
  const gold = makeScenario(level, true);
  add('Inspect the work order and start the practical demonstration', () => {
    g().open('work');
    g().beginAttempt();
  });
  if (level === 'L00') {
    add('Advance tutorial dialogue', () => g().next());
    add('Revisit the previous tutorial line', () => g().previous());
    add('Minimize the dialogue', () => g().minimize());
    add('Restore the exact conversation', () => g().restore());
    add('Use the movement controller', () => g().action('teleport'));
    add('Pick up the training cube', () => g().action('grip'));
    add('Place the training cube', () => g().action('grip'));
    add('Inspect PC-01 and its Ethernet socket', () => {
      g().select('PC-01');
      g().snap({ device: 'PC-01', port: 'ETH0' });
    });
    add('Execute PC-01: hostname', () => {
      g().select('PC-01');
      g().command('hostname');
    });
    add('Open Tool Tablet', () => g().open('tablet'));
    add('Open the Authority Handbook', () => g().open('handbook'));
  }
  if (level === 'L12')
    for (const [id, label] of [
      ['A-02', 'physical cable'],
      ['C-01', 'host gateway'],
      ['SW-B', 'trunk VLAN allowance'],
      ['R3', 'return route'],
      ['R2', 'DHCP relay'],
      ['S-C', 'DNS A record'],
    ])
      add(`Diagnose ${id}: ${label}`, () => {
        g().select(id);
        useWindows.getState().open('work');
        const device = getDevice(g().network, id);
        useGame.setState({
          notice: `Observed ${id} (${label}): ${JSON.stringify({ ports: device.ports, gateway: device.gateway, routes: device.routes, records: device.records, cables: g().network.cables.filter((c) => c.a?.device === id || c.b?.device === id) })}`,
        });
      });
  for (const cable of gold.cables) {
    let id = '';
    add(`Inspect cable for ${cable.a!.device} ↔ ${cable.b!.device}`, () => {
      const existing = g().network.cables.find(
        (c) =>
          JSON.stringify(c.a) === JSON.stringify(cable.a) && JSON.stringify(c.b) === JSON.stringify(cable.b),
      );
      if (existing) {
        id = existing.id;
        g().open('links');
        return;
      }
      g().mutate((n) => {
        for (const c of n.cables)
          for (const side of ['a', 'b'] as const)
            if ([cable.a, cable.b].some((e) => JSON.stringify(e) === JSON.stringify(c[side]))) c[side] = null;
      });
      g().takeCable();
      id = g().held!.cable;
      g().open('inventory');
    });
    for (const side of ['a', 'b'] as const) {
      const endpoint = cable[side]!;
      add(`Attach end ${side.toUpperCase()}: ${endpoint.device} / ${endpoint.port}`, () => {
        g().select(endpoint.device);
        const c = g().network.cables.find((c) => c.id === id)!;
        if (JSON.stringify(c[side]) !== JSON.stringify(endpoint)) {
          useGame.setState({ held: { cable: id, side } });
          g().snap(endpoint);
        }
        if (side === 'b') g().open('links');
      });
    }
  }
  if (level === 'L00') {
    add('Inspect the live link, detach one connector and observe it go down', () => {
      g().open('links');
      const c = g().network.cables.find((c) => c.a && c.b)!;
      g().detach(c.id, 'b');
    });
    add('Reconnect the connector and request a tutorial hint', () => {
      g().snap({ device: 'SW-01', port: 'ETH1' });
      g().hint();
    });
    add('Save the tutorial checkpoint', () => g().save());
    return steps;
  }
  for (const d of gold.devices) {
    const initial = makeScenario(level).devices.find((q) => q.id === d.id)!;
    for (const p of d.ports) {
      const old = initial.ports.find((q) => q.id === p.id);
      if (JSON.stringify(old) === JSON.stringify(p)) continue;
      add(`Configure ${d.id} / ${p.id} using the device interface editor`, () => {
        g().select(d.id);
        g().mutate((n) => {
          const device = getDevice(n, d.id);
          const i = device.ports.findIndex((q) => q.id === p.id);
          if (i < 0) device.ports.push(clone(p));
          else device.ports[i] = clone(p);
        });
      });
    }
    if (d.kind === 'switch' || d.kind === 'router') {
      add(`Inspect ${d.id}`, () => g().select(d.id));
      add(`Open the console for ${d.id}`, () => useWindows.getState().open('device', d.id, 'terminal'));
      for (const cmd of [
        'enable',
        'configure terminal',
        `hostname ${d.hostname}`,
        ...(d.secret ? [`enable secret ${d.secret}`] : []),
        ...(d.ssh ? ['ip ssh version 2'] : []),
        'end',
      ])
        addCommand(d.id, cmd);
    }
    for (const field of ['gateway', 'dns', 'http', 'records', 'ssid', 'password', 'pool'] as const)
      if (JSON.stringify(d[field]) !== JSON.stringify(initial[field]))
        add(`Apply ${d.id} ${field} settings`, () => {
          g().select(d.id);
          g().mutate((n) => Object.assign(getDevice(n, d.id), { [field]: clone(d[field]) }));
        });
    for (const route of d.routes.filter(
      (r) => !initial.routes.some((q) => JSON.stringify(q) === JSON.stringify(r)),
    ))
      for (const cmd of [
        'enable',
        'configure terminal',
        `ip route ${route.network} ${route.mask} ${route.via}`,
        'end',
      ])
        addCommand(d.id, cmd);
    for (const route of d.routes6.filter(
      (r) => !initial.routes6.some((q) => JSON.stringify(q) === JSON.stringify(r)),
    ))
      for (const cmd of [
        'enable',
        'configure terminal',
        `ipv6 route ${route.network}/${route.mask} ${route.via}`,
        'end',
      ])
        addCommand(d.id, cmd);
    if (d.kind === 'router' || d.kind === 'switch')
      for (const cmd of ['end', 'copy running-config startup-config']) addCommand(d.id, cmd);
  }

  if (gold.allocations)
    add('Allocate aligned, non-overlapping VLSM networks', () => {
      g().open('work');
      g().mutate((n) => (n.allocations = clone(gold.allocations)));
    });
  if (gold.wireless)
    add('Associate the wireless client using the configured SSID and key', () =>
      g().mutate((n) => (n.wireless = clone(gold.wireless))),
    );
  if (['L08', 'L11', 'L12'].includes(level))
    add(
      level === 'L08'
        ? 'Renew the client lease through the local DHCP server'
        : 'Renew the client lease through the remote DHCP server and relay',
      () => {
        const id = level === 'L08' ? 'PC-01' : 'B-01';
        g().select(id);
        g().command('ipconfig /renew');
      },
    );
  for (const a of gold.devices.filter((d) => d.kind === 'pc'))
    for (const b of gold.devices.filter((d) => d.kind === 'pc'))
      if (a.id !== b.id && b.ports[0].ip) {
        addCommand(a.id, `ping ${b.ports[0].ip}`);
        addCommand(a.id, `tracert ${b.ports[0].ip}`);
      }
  if (level === 'L04') addCommand('PC-01', 'ping 2001:db8:80:1::1');
  if (level === 'L11') addCommand('A-01', 'ping 2001:db8:80:3::20');
  if (level === 'L09') addCommand('LAPTOP-01', 'ping 192.168.9.1');
  if (gold.devices.some((d) => d.kind === 'server'))
    add('Resolve the archive, test IP reachability, and verify its HTTP service', () => {
      g().mutate((n) => {
        const client = n.devices.find((d) => d.kind === 'pc')!,
          server = n.devices.find((d) => d.kind === 'server')!;
        const result = resolve(n, client.id, 'archive.netvrse.test');
        if (result.ok && result.address && ping(n, client.id, result.address).ok && server.http)
          g().event('web');
      });
    });
  if (['L06', 'L12'].includes(level))
    add('Record the demonstrated symptom, test, repair and verified result', () => {
      useGame.setState({
        report:
          'Symptom: network service failure\nHypothesis: authored configuration faults\nTest: recorded network diagnostics\nChange: demonstrated cable and configuration repairs\nVerification: request/return paths and archive service tested',
      });
      g().evaluate();
    });
  add('Verify every required network objective', () => g().evaluate());
  return steps;
}
export type PlaybackStatus = 'idle' | 'manual' | 'playing' | 'paused' | 'inspecting' | 'complete';
type Entry = { id: string; label: string; explanation: string; speaker: string; result: string };
let handle: ReturnType<typeof setTimeout> | undefined;
export const useDemo = create<{
  scenarioLevel: string;
  steps: Step[];
  index: number;
  running: boolean;
  status: PlaybackStatus;
  label: string;
  result: string;
  history: Entry[];
  checkpoints: Checkpoint[];
  needsRestore: boolean;
  target: Step['target'];
  start: () => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  stopInspect: () => void;
  resume: () => void;
  restore: () => void;
  restart: () => void;
  replay: () => void;
  skip: () => void;
  reset: () => void;
}>((set, get) => {
  const allowed = () =>
    useGame.getState().mode === 'professor' &&
    !useGame.getState().teachingPreview &&
    useGame.getState().level === get().scenarioLevel &&
    ['training', 'completion'].includes(useGame.getState().journey.phase) &&
    !useOpening.getState().busy;
  const halt = () => {
    clearTimeout(handle);
    handle = undefined;
  };
  const initialize = () => {
    if (useGame.getState().mode !== 'professor' || useOpening.getState().busy) return;
    halt();
    const level = useGame.getState().level;
    useGame.getState().start('professor', level);
    useGame.setState({ teachingPreview: false, dialogue: false });
    const steps = plan(level);
    set({
      scenarioLevel: level,
      steps,
      index: 0,
      running: false,
      status: 'manual',
      label: 'Ready — click Next Step to begin',
      result: 'No actions have been executed.',
      history: [],
      checkpoints: [captureCheckpoint()],
      needsRestore: false,
      target: steps[0]?.target,
    });
  };
  const diverged = () => {
    const checkpoint = get().checkpoints[get().index];
    return (
      !!checkpoint && configurationFingerprint(captureCheckpoint()) !== configurationFingerprint(checkpoint)
    );
  };
  return {
    scenarioLevel: '',
    steps: [],
    index: 0,
    running: false,
    status: 'idle',
    label: 'Ready',
    result: '',
    history: [],
    checkpoints: [],
    needsRestore: false,
    target: undefined,
    start: initialize,
    restart: initialize,
    reset: initialize,
    next: () => {
      halt();
      if (!allowed()) {
        set({ running: false });
        return;
      }
      const s = get();
      if (s.index >= s.steps.length) {
        set({ running: false, status: 'complete' });
        return;
      }
      if (diverged()) {
        set({
          running: false,
          status: 'inspecting',
          needsRestore: true,
          result:
            'The configuration changed while inspecting. Restore the saved checkpoint before continuing.',
        });
        return;
      }
      const step = s.steps[s.index],
        before = s.checkpoints[s.index];
      try {
        if (s.checkpoints[s.index + 1]) restoreCheckpoint(s.checkpoints[s.index + 1]);
        else step.run();
      } catch (error) {
        restoreCheckpoint(before);
        set({
          running: false,
          status: 'paused',
          result: `Step could not finish: ${String(error)}. The previous safe checkpoint has been restored.`,
        });
        return;
      }
      const after = captureCheckpoint();
      const entry = s.history[s.index] || {
        id: step.id,
        label: step.label,
        explanation: step.explanation,
        speaker: step.speaker,
        result: checkpointResult(before, after),
      };
      const checkpoints = [...s.checkpoints];
      checkpoints[s.index + 1] = after;
      const history = [...s.history];
      history[s.index] = entry;
      const index = s.index + 1,
        complete = index === s.steps.length;
      set({
        index,
        label: step.label,
        result: entry.result,
        history,
        checkpoints,
        target: step.target,
        status: complete ? 'complete' : s.running ? 'playing' : 'manual',
        running: s.running && !complete,
        needsRestore: false,
      });
      if (complete) {
        if (useGame.getState().journey.phase === 'completion') useGame.getState().open('signal');
      } else if (s.running) handle = setTimeout(() => get().next(), 1600);
    },
    previous: () => {
      halt();
      if (!allowed() || get().index <= 1) return;
      const index = get().index - 1,
        snapshot = get().checkpoints[index],
        entry = get().history[index - 1];
      restoreCheckpoint(snapshot);
      set({
        index,
        running: false,
        status: 'manual',
        label: entry.label,
        result: entry.result,
        target: get().steps[index - 1]?.target,
        needsRestore: false,
      });
    },
    pause: () => {
      halt();
      set({
        running: false,
        status: get().index === get().steps.length && get().steps.length ? 'complete' : 'paused',
      });
    },
    play: () => {
      if (!allowed() || get().index >= get().steps.length) return;
      if (diverged()) {
        set({ needsRestore: true, status: 'inspecting', running: false });
        return;
      }
      set({ running: true, status: 'playing' });
      get().next();
    },
    stopInspect: () => {
      halt();
      set({ running: false, status: 'inspecting', needsRestore: false });
    },
    resume: () => {
      if (!allowed()) return;
      if (diverged()) {
        set({
          needsRestore: true,
          status: 'inspecting',
          running: false,
          result:
            'Your manual edits are preserved. Restore the demonstration checkpoint to safely resume the planned sequence.',
        });
        return;
      }
      set({ status: 'manual', needsRestore: false, running: false });
    },
    restore: () => {
      if (!allowed() || !get().checkpoints[get().index]) return;
      restoreCheckpoint(get().checkpoints[get().index]);
      set({
        needsRestore: false,
        status: 'manual',
        running: false,
        result: 'Demonstration checkpoint restored. Next Step resumes at the next unfinished action.',
      });
    },
    replay: () => {
      halt();
      if (!allowed() || !get().index) return;
      const s = get(),
        index = s.index - 1;
      restoreCheckpoint(s.checkpoints[index]);
      set({ index, running: false, status: 'manual' });
      get().next();
    },
    skip: () => {
      halt();
      if (!allowed()) return;
      set({ running: false, status: 'manual' });
      while (get().index < get().steps.length) {
        const i = get().index;
        get().next();
        if (get().index === i) break;
      }
    },
  };
});

```

## `src/engine/teachingDemo.ts`

```tsx
import { create } from 'zustand';
import { useGame } from '../store';
import { plan, type Step } from './demo';
import { teachingActive, teachingCompletionFlag } from './teachingConversation';
import { useWindows, withDemoWindows } from '../windows';
import {
  captureCheckpoint,
  restoreCheckpoint,
  configurationFingerprint,
  checkpointResult,
  type Checkpoint,
} from './demoCheckpoint';
export const demonstrationEvent = (level: string) => `${level}:DEMONSTRATION_WATCHED`;
let timer: ReturnType<typeof setTimeout> | undefined;
interface TeachingDemoState {
  active: boolean;
  level: string;
  steps: Step[];
  index: number;
  playing: boolean;
  inspecting: boolean;
  needsRestore: boolean;
  result: string;
  checkpoints: Checkpoint[];
  start: () => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  stopInspect: () => void;
  restoreCurrent: () => void;
  finish: () => void;
  cancel: () => void;
}
export const useTeachingDemo = create<TeachingDemoState>((set, get) => {
  const halt = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const allowed = () =>
    get().active &&
    useGame.getState().screen === 'game' &&
    useGame.getState().level === get().level &&
    teachingActive(useGame.getState());
  const differs = () => {
    const saved = get().checkpoints[get().index];
    return !!saved && configurationFingerprint(captureCheckpoint()) !== configurationFingerprint(saved);
  };
  return {
    active: false,
    level: '',
    steps: [],
    index: 0,
    playing: false,
    inspecting: false,
    needsRestore: false,
    result: '',
    checkpoints: [],
    start: () => {
      const g = useGame.getState();
      if (!teachingActive(g) || get().active) return;
      halt();
      const steps = plan(g.level);
      steps[0] = { ...steps[0], run: () => withDemoWindows(() => useGame.getState().open('work')) };
      set({
        active: true,
        level: g.level,
        steps,
        index: 0,
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Watch the real devices and windows. Next demonstrates one action.',
        checkpoints: [captureCheckpoint()],
      });
    },
    next: () => {
      halt();
      if (!allowed()) {
        set({ playing: false });
        return;
      }
      const s = get();
      if (s.index >= s.steps.length) {
        set({ playing: false });
        return;
      }
      if (differs()) {
        set({
          playing: false,
          inspecting: true,
          needsRestore: true,
          result:
            'The configuration changed during inspection. Restore this demonstration checkpoint to continue.',
        });
        return;
      }
      const before = s.checkpoints[s.index];
      try {
        if (s.checkpoints[s.index + 1]) restoreCheckpoint(s.checkpoints[s.index + 1], true);
        else s.steps[s.index].run();
      } catch (error) {
        restoreCheckpoint(before, true);
        set({
          playing: false,
          result: `The action could not finish: ${String(error)}. The previous safe state was restored.`,
        });
        return;
      }
      const after = captureCheckpoint(),
        checkpoints = [...s.checkpoints];
      checkpoints[s.index + 1] = after;
      const index = s.index + 1;
      set({
        index,
        checkpoints,
        result: checkpointResult(before, after),
        inspecting: false,
        needsRestore: false,
        playing: s.playing && index < s.steps.length,
      });
      if (s.playing && index < s.steps.length) timer = setTimeout(() => get().next(), 1800);
    },
    previous: () => {
      halt();
      if (!allowed() || get().index <= 1) return;
      const index = get().index - 1;
      restoreCheckpoint(get().checkpoints[index], true);
      set({
        index,
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Previous demonstrated action restored. Inspect its actual settings and console.',
      });
    },
    play: () => {
      if (!allowed() || get().index >= get().steps.length) return;
      set({ playing: true });
      get().next();
    },
    pause: () => {
      halt();
      set({ playing: false });
    },
    stopInspect: () => {
      halt();
      set({ playing: false, inspecting: true });
    },
    restoreCurrent: () => {
      halt();
      if (!allowed()) return;
      restoreCheckpoint(get().checkpoints[get().index], true);
      set({
        playing: false,
        inspecting: false,
        needsRestore: false,
        result: 'Demonstration checkpoint restored. Continue when ready.',
      });
    },
    finish: () => {
      if (!allowed() || get().index !== get().steps.length) return;
      if (differs()) {
        set({
          playing: false,
          inspecting: true,
          needsRestore: true,
          result: 'Restore the completed demonstration checkpoint before returning to practice.',
        });
        return;
      }
      const snapshot = get().checkpoints[0],
        level = get().level;
      halt();
      set({ active: false, playing: false });
      restoreCheckpoint(snapshot, true);
      useWindows.getState().closeForTravel();
      useGame.getState().event(demonstrationEvent(level));
      useGame.getState().persist();
      useGame.getState().restore();
    },
    cancel: () => {
      halt();
      const s = get();
      set({ active: false, playing: false, inspecting: false, needsRestore: false });
      if (s.active && s.checkpoints[0]) restoreCheckpoint(s.checkpoints[0], true);
    },
  };
});
export function previewTeaching(level: string, practiceOnly = false) {
  if (!/^L(0[1-9]|1[0-2])$/.test(level)) return;
  useTeachingDemo.getState().cancel();
  useGame.setState({ screen: 'menu' });
  useGame.getState().start('professor', level);
  useGame.setState({
    teachingPreview: true,
    dialogue: true,
    flags: useGame.getState().flags.filter((f) => f !== teachingCompletionFlag(level)),
    events: practiceOnly ? [demonstrationEvent(level)] : [],
    attemptActive: false,
  });
  // Keep the Professor chapter/scene picker available while previewing the lesson.
}

```

---

# 4. Authored level and objective metadata

## L00 — Orientation

- **Stage:** ONBOARDING
- **Concepts:** VR controller onboarding
- **Objective:** Grab, teleport, dialogue navigation, PC inspection, Tool Tablet, connection/cable inspection
- **Completion contract:** No score; successful interactions and link state

## L01 — EVERYTHING IS CONNECTED. ALMOST

- **Stage:** STAGE 1
- **Concepts:** What a network is; first IOS
- **Objective:** Build two-PC switched network; short layers/encapsulation demo; save switch config
- **Completion contract:** Device/port/link match + saved hostname/password + message delivered

## L02 — A VERY IMPORTANT DELIVERY

- **Stage:** STAGE 1
- **Concepts:** Physical, number systems, MAC learning
- **Objective:** Binary-dotted-mask config, physical link repair, learn forwarding MAC
- **Completion contract:** Mask correct, local ping succeeds, table learned and frame delivered

## L03 — THE PACKET THAT WENT NOWHERE

- **Stage:** STAGE 1
- **Concepts:** Network Layer, ARP and basic router
- **Objective:** One router R1 two interfaces, host gateways, cross-network packet delivery
- **Completion contract:** Bidirectional ping, enabled interfaces and correct local ARP

## L04 — AN ADDRESS FOR EVERYONE

- **Stage:** STAGE 2
- **Concepts:** Subnetting/VLSM, IPv6, ICMP
- **Objective:** /24 to /26; hosts=20; VLSM 50/20/10; IPv6; ping/tracert
- **Completion contract:** 45/18/9 new VLSM, IPv6 host-to-router, diagnostics success

## L05 — THE MESSAGE HAS ARRIVED. SORT OF

- **Stage:** STAGE 2
- **Concepts:** Transport/application and hardening
- **Objective:** TCP/UDP guided; observe DNS/DHCP; SSH minimum; fix web-service issue
- **Completion contract:** Web status corrected + approved management hardening + tests

## L06 — THE FIRST REAL NETWORK

- **Stage:** STAGE 2
- **Concepts:** Build small office and systematic diagnosis
- **Objective:** Design, build, configure LAN, report symptom/hypothesis/test/change/verify
- **Completion contract:** Network meets full work order and report reflects real actions

## L07 — WELCOME TO ENTERPRISE. PLEASE DON'T BREAK ANYTHING

- **Stage:** STAGE 3
- **Concepts:** VLAN, trunk, inter-VLAN
- **Objective:** VLAN 10 HR/20 Sales; management VLAN99; native VLAN999; router subinterfaces
- **Completion contract:** Access/trunk/SVI/gateway/ROAS policy + cross-VLAN ping

## L08 — DO NOT PANIC. WE HAVE A BACKUP

- **Stage:** STAGE 3
- **Concepts:** STP/EtherChannel/DHCPv4, IPv6 dynamic, FHRP
- **Objective:** Guided STP/SLAAC/HSRP; repair EtherChannel and DHCPv4
- **Completion contract:** Bundle active and correct unique DHCPv4 client lease

## L09 — NOT EVERY CONNECTION SHOULD BE TRUSTED

- **Stage:** STAGE 3
- **Concepts:** Switch and WLAN security
- **Objective:** Port security after access mode; wireless router SSID/security association
- **Completion contract:** Authorized port only + wireless client reaches intended endpoint

## L10 — THREE BUILDINGS. THREE ROUTERS. ONE VERY BAD DAY

- **Stage:** STAGE 4
- **Concepts:** Three-router static/default routes
- **Objective:** Configure static/default and return paths across campus buildings
- **Completion contract:** All A-B-C IPv4 bidirectional paths + saved configs

## L11 — THE WORLD'S MOST IMPORTANT ADDRESS BOOK

- **Stage:** STAGE 4
- **Concepts:** IPv6 static + DHCP relay + DNS
- **Objective:** IPv6 routes; remote DHCP lease from R1 through R2; A record on S-C
- **Completion contract:** Three separate IPv6, DHCP relay and DNS outcomes all pass

## L12 — THE LAST CONNECTION

- **Stage:** STAGE 4
- **Concepts:** Integrated final campus restoration
- **Objective:** Repair six curated fault families across 3-router campus and submit incident report
- **Completion contract:** All six validators + report + endpoint connectivity + final story flags

---

*Generated from the NetVRse prototype on 2026-12-04. Story dialogue entries: 414.*

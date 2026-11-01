# Network simulation

## Implemented and tested

- Unique cable occupancy, independent cable endpoints, detach/reattach, enabled-interface link state.
- IPv4 octet and contiguous-mask validation, local subnet decisions, network/broadcast host rejection.
- Switch traversal confined to VLANs; access and trunk tagging rules; source MAC learning.
- Local next-hop ARP entries. Remote hosts resolve their gateway rather than a remote host's MAC.
- Connected, static and default routes with longest-prefix selection, loop detection and separate return-path verification.
- Manual IPv6 prefix matching and static routes across the campus fixture. IPv6 endpoint default routes are held separately from IPv4 gateways.
- DHCP pool allocation with excluded, occupied and leased addresses avoided; repeated client renewals retain a valid lease; reachable relay configuration is required for remote pools.
- Reachable DNS server and A-record resolution; NXDOMAIN, wrong-address answers, IP failure and HTTP-off failures remain distinct.
- VLAN router subinterfaces, physical parent interface state, restricted source-MAC ports.
- VLSM allocation checks: parent subnet, minimal sufficient capacity, aligned network boundaries and no overlap.
- Wireless association requires matching SSID and key; the modeled endpoint is the wireless router.
- A mode-sensitive IOS subset and PC command subset backed by these data structures.

## Simplifications

- This is graph-based deterministic forwarding, not a discrete-event packet emulator. There is no full Ethernet frame serialization, collision model, queue timing, TCP stack or real HTTP server.
- MAC learning is recorded, but traversal uses a loop-bounded reachability search rather than simulating each unknown-unicast frame copy and table aging.
- EtherChannel compatibility checks channel IDs, mode, native VLAN and allowed VLANs. No LACP negotiation/timers or hashing are simulated.
- Wireless is credential-based association to a router, without RF propagation, channels, encryption, WLC or roaming. General wired-to-wireless bridging is not implemented.
- IPv6 uses deterministic local-link reachability; Neighbor Discovery packets and dynamic address assignment are conceptual demonstrations.
- DHCP allocation is bounded to /16–/30 pools. Lease expiration/timers, DHCP options beyond gateway/DNS and full DORA packet animation are not implemented.
- SSH is an educational configuration flag, not a cryptographic session. Several GDD IOS catalog commands remain unsupported and are explicitly rejected.
- Port-security models an allowed source MAC; violation counters, sticky learning and all vendor modes are not modeled.
- No OSPF, ACL, NAT, VPN, WAN implementation, QoS or automation.

## Assessment cautions

Current assessment repair: active Student DIY attempts now count changed wrong curated configuration fields, wrong required cable-port commits, supported IOS configuration rejection and repeated incorrect Execute actions. Guided practice, L00 and Professor playback are unscored. Current points/stars and best stars are separate. This supersedes the original VLSM-only penalty note below; the emulator and report-quality limitations still apply.

Only mandatory-state success produces stars. Zero hints/invalid commits yields three stars; one or two yields two; more yields one. Hint costs follow 5/10/15 points. Invalid VLSM allocation commits are counted; the complete per-command semantic invalid-commit policy remains partial. A perfect prototype result must not be presented as full curriculum mastery.

Incident reports require five populated stages and actual network/service events. Their prose is not automatically judged for factual correctness; professor review remains necessary.

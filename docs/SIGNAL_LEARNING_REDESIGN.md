# SIGNAL teaching revision — November 2

Implemented components:

- Network Journey, launched through Tool Tablet, is available with every current scenario. It runs an ICMP reachability check against a cloned live network and explains the actual returned path. It does not configure devices, learn forwarding entries in the authoritative network, or award mission progress.
- Stages explain diagnostic data, IP encapsulation without invented TCP/UDP headers, Ethernet framing, physical transmission, switch forwarding, router frame replacement, destination processing, and reply verification. Failures terminate in an explanation instead of successful delivery.
- Play, Pause, Previous Stage, Next Stage, Replay, Reset, header/layer inspection, and simplified/technical views are functional. Network changes reset playback and recompute results.
- SIGNAL concept introductions cover L00–L12 using the existing level mapping. L02/L04 include interactive binary/hex switches and an adjustable IPv4 prefix example with mask, network, broadcast, usable range and host capacity.
- Existing practical exercises, lesson content, mission validators and Professor playback remain available.

Scope still incomplete:

- The journey is a floating stage/path diagram, not animated traffic along 3D cables. Header fields are educational descriptions rather than captured wire packets. TTL is explained but no measured TTL counter is shown.
- No complete A–H teaching state machine, distinct guided/challenge scenarios, prerequisite mastery tracking or mandatory practice gates has been delivered across the campaign. Concept introductions are not proof of mastery.
- New concept experiments for DHCP, DNS, VLANs and routing are not yet complete. Existing documented simplified/conceptual activities remain as before.
- The earlier title cinematic, Roleforge choreography and snapping requests remain pending.

Validation: 107 unit tests passed, including all-level journey/engine agreement, failure behavior and non-mutating inspection. TypeScript, ESLint and production build passed. One new Edge browser test passed for working/blocked destinations, stage navigation, technical headers and reset. Existing browser regressions were not rerun in this revision. Build retains dependency-comment and bundle-size warnings.

Changes are in the original workspace, not yet synchronized to the separate GitHub Desktop repository.

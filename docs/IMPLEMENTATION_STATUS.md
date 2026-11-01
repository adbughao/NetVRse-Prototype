# Implementation status

Fresh project created October 31, 2026. No old code or memory used.

## Delivered prototype

- New React/TypeScript/Vite/WebGL project, separated content, simulation, gameplay and presentation layers.
- All V3.2 sheets extracted with ExcelJS; exact story records validated.
- Main menu, comfort acknowledgment, first-person movement, inspectable equipment, eight recognizable story characters, portraits, classroom and Roleforge presentation.
- Working cable endpoints, physical graph updates, link indicators, Link Inspector and device configuration.
- Exact authored dialogue, previous/next, minimize/restore, read history, private scripted SIGNAL, quest checks, chapter selection, revelations and both ending previews.
- Thirteen practical chapter fixtures with live validators; all configured fixtures pass their unit-tested prototype completion contracts.
- Simulated PC/IOS commands, generator, IPv4/IPv6 routing, VLANs, DHCP/relay, DNS/HTTP, VLSM and basic source-MAC/wireless checks.
- Starter and empty Freeplay, device placement controls, cable inventory, timer, schema-validated saves.
- Separate Professor profile and save, scene selector, broken/configured snapshots and ending previews.
- Eight GLB assets and 55 SVG portraits; no remote media dependencies.
- Production offline cache after the initial local load.

## Partial or conceptual

The story-flow/teleportation, completion windows, scored-attempt tracking and all-level Professor action playback were repaired after the initial prototype. See STORY_FLOW_REPAIR.md for the current contracts; it supersedes the initial progression/scoring limitations below where those repairs apply.

- Campaign chapters have functional prototype pathways; this is not every lesson station and event in the full GDD.
- Only selected L00 dialogue lines wait for their exact actions; later chapters gate revelations/advancement at chapter completion, not every individual screenplay trigger.
- Orientation consolidates the 18-step source tutorial into ten tracked groups.
- EtherChannel, wireless, SSH, MAC forwarding and reports use documented simplified models.
- STP, FHRP, TCP/UDP and dynamic IPv6 use explicitly labeled conceptual observation cards.
- The full CLI catalog, complete invalid-commit penalty rules, polished narrative cinematics, distinct architecture for every environment, arbitrary object dragging and all requested accessibility/audio controls remain incomplete.
- No headset tracking, Unity project, hand tracking or full character animation/rigging is delivered; those are outside this desktop prototype.

## Milestones

Extraction/setup, visual foundation, physical interaction, network foundation, Freeplay and Professor workflow are implemented at prototype depth. Campaign/story, tutorial fidelity and final polish are partial relative to the complete brief. This document deliberately does not label the full GDD implementation complete.

## Verification

The story-flow repair adds all-level state/simulation tests and end-to-end invitation/return/playback checks. The suite now contains 74 passing unit tests; the full browser regression suite passed 14 checks, with focused journey checks repeated after playback refinements. See STORY_FLOW_REPAIR.md for coverage details.

Freeplay racks, a separate Placement inspector tab, corrected port anchors, expanded contrast rules, a walking/shocked Nexus crowd and controller-driven laboratory interactions are documented in RACK_AND_INTERFACE_REVISION.md. The current unit suite contains 39 passing tests.

The opening was subsequently revised with seated lab spawning, sleep/night transition, locked-door progression, a Central Nexus dome, transfer tunnel, a separate named SIGNAL interface/orb, movable windows, registry role groups, an expanded beginner guide and cable selection. See OPENING_REVISION.md for the revision's checks and remaining full-playthrough verification limit.

See `VALIDATION.md` for the final run results and limitations. Network tests validate actual failure and recovery cases, not only UI colors. Browser tests operate visible controls. Any configured demo state is separate from earned student progress.

The November 1 manual playback revision adds reversible Previous/Next, optional automatic playback, Stop & Inspect, edit detection and explicit checkpoint restoration across all 13 levels. Tools now use independent floating windows. See PROFESSOR_MANUAL_PLAYBACK.md for behavior and remaining scope. Its expanded unit suite passes 89 tests, including full backward/forward traversal of every level plan.

# L01 hands-on lab v2

L01's guided practice now uses 47 separately authored character/SIGNAL dialogue steps in `src/engine/l01Dialogue.ts`. This replaces L01's generic conversation. L02–L12 retain their existing conversations; this change does not claim the same bespoke rewrite for those levels.

The student watches the required simulation demonstration, then practices on the restored scenario before Do It Yourself unlocks. The Professor-only direct URL `/?teaching-preview=L01&practice=1` skips the demonstration for reviewing the practice dialogue without modifying student saves.

## Required practice

- Open Cable Inventory, select Ethernet, take a fresh cable, select each device and attach each connector to its exact socket.
- Open Link Inspector, inspect the occupied socket, detach and reconnect a connector, and confirm the live physical path.
- Open Terminal, inspect user EXEC, enter privileged EXEC, inspect interfaces, and use Generator to prepare and execute configuration-mode commands.
- Learn command keywords versus parameters, set the scenario hostname and enable secret, leave global configuration, and inspect active settings.
- Save with `copy running-config startup-config` and inspect the startup configuration.
- Open and expand each PC's network interface settings to inspect the actual addresses and mask.
- Execute ping and trace in both directions, then inspect the switch's learned MAC table.

Every action includes its purpose, exact current instruction and expected result. Next is gated by UI events and/or real simulation state. Final completion requires all mandatory L01 network checks. Demonstration events do not substitute for the student's own practice. The existing scored independent phase starts with a fresh network.

Values come from the current L01 scenario definition, including SW-LAB, demo-protected and the authored PC addresses. Dialogue explains that ICMP runs directly over IP, and distinguishes the simulator's switch-inclusive path visualization from real routed traceroute. The prototype stores an enable secret but does not simulate password authentication on `enable`; the lesson states this explicitly. Saving records startup configuration without simulating a hardware reboot.

The conversation stays scrollable above the taskbar. SIGNAL's instruction text has a light background with dark text. Standalone windows retain focus stacking when supplied custom dimensions.

Legacy L01 student profiles that had already bypassed the old guide are backed up locally under `netvrse-before-l01-lab2` before starting the new practice. Existing best scores and story progress are preserved. New partially completed practice can resume normally.

## Verification

- Unit coverage checks granular authored actions, mode/parameter explanations, live cable gates and legacy-save migration.
- Browser coverage opens the fresh preview, checks the required demonstration/practice separation, performs the cable controls, and completes all 47 practice steps through the actual UI before entering DIY and repeating teaching.

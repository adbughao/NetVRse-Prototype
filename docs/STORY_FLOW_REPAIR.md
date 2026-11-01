# Story-flow, assessment and Professor playback repairs

## Runtime state

Older version-1 saves without journey metadata migrate using their completed levels, current scene and seen mystery scenes. A pending reveal and existing best stars are retained rather than restarting the campaign or silently marking unseen stories complete.

`store.ts` now saves one journey record: phase, story location, pending invitation and completed post-mission story sequences. Its phases are prologue, briefing, invitation, training, completion, reveal and ending. Networking completion and completion of the associated story are separate facts. Chapter selection no longer bypasses a pending invitation.

Invitations remain in SIGNAL after **Not Yet**. Only **Teleport to Training Grounds** enters a new training mission. Mandatory network validators produce the completion window once. **Return to Story** uses the existing cube-transfer effect and loads the corresponding reveal. Only completing that reveal unlocks the next briefing and invitation. All transitions use the shared transfer busy guard; input is blocked while transferring. Dialogue checkpoints preserve the current line without falsely awarding the tutorial's manual-save interaction.

## Source order and destinations

| Completed mission | Return scene | Location |
|---|---|---|
| L00 | Original final Pip exchange from L00-S03, presented as runtime scene L00-RETURN | Concourse Plaza |
| L01 | L01-S05 | Concourse Plaza |
| L02 | L02-S05 | Concourse Plaza |
| L03 | L03-S05 | Concourse Plaza |
| L04 | L04-S07 | Address District hub display |
| L05 | L05-S05 | Concourse public archive display |
| L06 | L06-S04 | Concourse Plaza |
| L07 | L07-S05 | Enterprise District |
| L08 | L08-S07 | Enterprise public monitor |
| L09 | L09-S04 | Concourse Plaza |
| L10 | L10-S05 | Building C archive |
| L11 | L11-S05 | Recovered archive |
| L12 | L12-S04, then END-S01 | Central campus, then Roleforge/concourse |

The verbatim extracted dialogue file is unchanged. The runtime separates L00's final Pip exchange from tutorial dialogue, so Pip never appears in the tutorial room. L00 contains its required PC, switch and interaction props. Its completion is unscored and returns the student to Pip before offering L01.

The first authored scene of each chapter supplies the story briefing before its invitation; training continues with the following authored scene. In particular, L00's returned Pip exchange leads directly into L01-S01's overdue-delivery conversation before the L01 invitation, so those authored lines are not skipped. Later teaching scenes continue in source order, and the final mystery scene is blocked until the mission's return-to-story phase. L00 has no NPCs; later training sessions spawn only their current authored teaching characters. Recorded Cael voices stay in portraits rather than spawning the missing Engineer prematurely, and Shade's physical actor is reserved for the confrontation.

## Environments and actors

`StoryLocation.tsx` adds a long procedural Concourse hallway with side windows, animated binary streams/data particles, floor traces, an end entrance and background billboard citizens. Address, enterprise, archive and campus variants add district signboards, equipment towers, archive shelves and the three-building backdrop. These are simplified procedural sets, not finished cinematic environments. Major actors derive from the current authored scene's speakers rather than all speakers in a level. Arrival places the player approximately 2.8 metres from the first conversation actor. Normal dialogue advancement does not reset the camera.

## Numerical score and stars

Only an active student DIY attempt is penalized. Guided practice and L00 are unscored; inspection, Handbook, diagnostics and navigation do not deduct. The attempt begins at 100. Hints cost 5/10/15; counted configuration or wrong required-port commits cost 5. Scores clamp to 0–100 with no enabled timing bonus. Three stars require zero counted actions, two stars allow one or two mistakes/hints, one star allows more, and zero stars is shown until required validators pass.

Changed committed fields are checked against the curated scenario contract. Supported IOS syntax/mode failures for configuration commands are counted, and an explicit repeated wrong Execute counts as a new attempt. Diagnostic commands are free. Current attempt points/stars/mistake counts/hint counts and best stars are saved independently. Replay resets the attempt and can improve best stars without erasing story progress.

## Professor playback

`demo.ts` builds action plans for every L00–L12 fixture. It calls the same cable attachment, interface mutation, CLI, DHCP, DNS, ping, trace and validator APIs used by play. It never writes a completed flag to bypass validators. Dialogue controls, cube actions and cable endpoints are separate visible steps; configuration and console tabs follow the demonstrated action. Existing known-good connections are inspected, and broken/missing connections are attached through real port occupancy rules.

Controls: **Solve It For Me**, **Pause**, **Next Step**, **Replay Step**, **Skip Animation**, **Reset Scenario**. Skip Animation executes the remaining actions immediately; it still uses simulation and validators. Stale playback from one level cannot modify another level. Completion says Demonstration Only / Stars Not Recorded. Student awards and student save data remain untouched during playback. The professor can return to the reveal through the same completion window.

## Changed files

- Core coordination: `src/store.ts`, `src/engine/storyFlow.ts`, `src/engine/save.ts`, `src/engine/scenarios.ts`.
- Assessment: `src/engine/assessment.ts`, existing scoring functions reused from `network.ts`.
- Playback: `src/engine/demo.ts`, `src/components/DemoControls.tsx`.
- Presentation: `src/App.tsx`, `World.tsx`, `WorldLabels.tsx`, `StoryLocation.tsx`, `TravelOverlay.tsx`, `JourneyPanel.tsx`, `OpeningUI.tsx`, `DevicePanel.tsx`, `Activities.tsx`, `src/style.css`.
- Regression coverage: `tests/unit/journey.test.ts`, `tests/e2e/journey.spec.ts`; existing tests preserved.

## Verification and remaining limits

The unit suite includes every L00–L12 solver, every return/reveal/next invitation, duplicate teleport attempts, pending invitation and completion reloads, score deductions, improved replay stars, playback controls, stale playback protection and both endings. Browser coverage exercises L00 → Pip → confirmed L01 invitation, Professor L01/L03 completion and returns, student-only visibility rules, and the existing networking/Freeplay/opening workflows. See VALIDATION.md for final counts.

This repair does not expand the underlying networking emulator: STP/FHRP/TCP/UDP/dynamic IPv6 remain explicitly guided/conceptual, EtherChannel and wireless remain simplified, and the supported IOS command subset remains bounded. Incident reports require populated stages and real network evidence events; their prose still needs human review. All-level progression is automated at state/simulation level; a single uninterrupted human Student playthrough of all twelve missions has not been performed. Some individual teaching beats retain their pre-existing shared event gates rather than a complete cinematic implementation of every screenplay stage direction.

# Guided lab and exact-answer hints — November 2

Implemented in `solutionGuide.ts`, `GuidedLabDialogue.tsx`, `taskHints.ts`, `App.tsx` and `DevicePanel.tsx`:

- Scenario-derived configuration instructions across L00–L12. Values come from the existing `makeScenario(level, true)` fixture, not one shared hardcoded answer.
- Student guided configuration conversations present an action, purpose, expected result and real network-state gate. Their Continue button is disabled until that configuration step passes. Inspection and rereading remain available.
- Direct hints disclose unfinished cable, interface, identity/secret, gateway/DNS, route, DHCP-pool, DNS-record, HTTP, wireless and allocation settings. They include concrete application/verification instructions. They do not automatically modify devices or complete objectives.
- Hint 3 currently includes all unfinished configuration prerequisites, rather than a minimal dependency graph for only the selected objective. Diagnostic verification actions are appended. Incident reports still require observed evidence rather than a fabricated solved report.
- Repeated explicit paid hints deduct their cost every time. Guided help is free; reading history adds no deduction. Existing scoring clamps numerical points at zero.
- DHCP lease requests no longer emit the generic communication-test completion event from the device configuration button.

Limitations: this is not the complete requested campaign redesign. Some steps group several settings or IOS commands instead of gating each click and command separately. Interface/command steps are not all linked to skill prerequisites, NPC conversations or required visual mini activities. Normal story dialogue and the existing DIY entry point can still be used independently of this guide. Demonstration → practice → distinct independent scenarios and mandatory mini-activity completion remain incomplete. Saved guided cursors/mastery records, complete task-specific hint dependencies and advanced activity coverage remain missing. The existing interactive Network Journey and concept experiments remain available.

Tests: 123 unit tests pass, including authored-answer consistency across all 13 levels, exact route/secret disclosures, non-mutating hints, repeated hint costs and zero-clamped scoring. The L10 browser test passes for exposing real route commands without completing its mission. TypeScript and production build pass. The build retains dependency annotation and bundle-size warnings. The full browser regression and a complete beginner playthrough of all levels were not run for this revision.

Changes remain in the original workspace and have not been synchronized to the separate GitHub Desktop repository.

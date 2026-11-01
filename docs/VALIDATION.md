# Validation — November 1, 2026

## Story-flow repair validation

- Strict TypeScript and ESLint pass.
- 74 unit tests pass in five files. New coverage exercises the real action solver for L00–L12, every return/reveal/next-invitation transition, both endings, pending invitation and completion reloads, exact dialogue-line reloads, repeated incorrect Execute actions, read-only inspection, best-rating replay improvement, equivalent valid default routes, stale playback protection, and older-save migration without losing a pending mystery or best stars.
- The complete browser regression suite passed all 14 checks. The focused journey checks were repeated after finer-grained playback and scene-specific NPC refinements. L00's complete returned conversation includes L01-S01 before the invitation. One focused run was interrupted by a source hot reload during testing; the stable-source rerun is used for its result.
- Production build succeeds; original extracted content still validates at 13 levels, 76 source scenes, 414 dialogue entries and 1,161 verbatim script records. Runtime L00-RETURN is an alias for existing source lines, not new dialogue.

See STORY_FLOW_REPAIR.md for changed files, source destinations, current behavior and remaining simulation limits. The original prototype validation below is retained as history.

| Check | Result |
|---|---|
| TypeScript strict typecheck | Passed |
| ESLint | Passed |
| Vitest | 35 tests passed in two files |
| Playwright | All seven scenarios passed; six passed in the final full run, the dialogue scenario passed on rerun after a development-server reload interrupted it |
| Production build | Passed; 700 modules transformed |
| Offline production reload | Passed in Edge with browser networking disabled; cached character GLB and SVG requests also passed |
| Content validation | 13 levels, 76 scenes, 414 exact dialogue entries and 1,161 verbatim script records |
| Asset validation | Eight valid embedded GLB models and 55 standalone SVG portraits |

Browser scenarios cover the character library, comfort acknowledgment, both professor ending previews and student-save isolation, dialogue navigation/minimize/restore, physical cable connect/disconnect with IOS configuration/save, independent empty-Freeplay saves, and scene-transition DOM ownership.

The first resumed browser run failed because its server was sandbox-isolated from Edge. After using a reachable local server, checks ran normally. A subsequent dialogue run was interrupted by Vite's automatic configuration reload; its stable-server rerun passed. These were not counted as successful checks until rerun.

Offline QA found and repaired two production-cache issues: root navigation was absent from the precache, and Windows path handling / Vary: Origin matching prevented static resource reuse. The final offline check passed after those corrections.

The build emits upstream Zod comment-annotation warnings; Rollup removes those comments and completes successfully. No runtime external art/font/API requests are required.

These results verify the documented prototype mechanics. They do not establish complete coverage of all lesson events, accessibility options, hardware assets or commands in the full GDD. See IMPLEMENTATION_STATUS.md and CONTENT_IMPLEMENTATION.md.

## November 1 — Professor manual playback revision

- 89 unit tests pass, including every step forward, every step backward and cached forward replay for L00–L12. Tests compare full networks, console output and event lists and verify student-save/award isolation.
- All 16 browser checks pass across the full regression and focused reruns. The manual demo test uses visible buttons, reverses a real IOS prompt change, stops playback, changes a hostname, restores explicitly and resumes. The window test verifies independent tools, idempotent focus, dragging, custom resizing, minimize/restore and recovery after viewport resizing.
- The initial full browser run passed 13 of 15 checks. Two existing checks needed explicit closing of the now-persistent Professor window and exact region locators for newly labeled window controls; both reruns passed. A new resize check found native/custom grip overlap; its corrected rerun passed.
- TypeScript, ESLint and authoritative content validation pass. Original story content remains 13 levels, 76 scenes, 414 dialogue lines and 1,161 script records.
- `docs/professor-manual-demo.png` records the real console, generator and step explanation together.

The title cinematic, Roleforge queue and complete progressive student-learning framework in the broader attachment remain outside this focused Professor playback revision. See PROFESSOR_MANUAL_PLAYBACK.md.

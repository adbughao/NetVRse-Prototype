# Architecture

## Layers

1. Content: `scripts/extract-gdd.mjs` imports the workbook with ExcelJS. `src/content/gdd.json` is the development archive. `story.json` contains only runtime story, level, tutorial and hint data; the answer sheet is excluded.
2. Simulation: `src/engine/network.ts` owns physical links, VLAN transit, address matching, forwarding, DHCP, DNS and results. It has no React dependency. `scenarios.ts` supplies initial and configured professor fixtures.
3. Gameplay: `gameplay.ts` evaluates chapter conditions and the GDD rating rubric. `storyGates.ts` prevents selected orientation confirmations before the corresponding action. `store.ts` coordinates events, dialogue, panel state and saves through Zustand.
4. Presentation: React Three Fiber renders geometry, materials and lighting. HTML world labels are projected from 3D coordinates into one React-owned overlay. The main UI never decides that a network test succeeded from visual color.

## Contracts

- `Network` → devices, physical cable endpoints, revision, optional subnet allocations and wireless associations.
- `Device` → stable ID, physical/logical ports, routes, services, MAC/ARP tables and scene position.
- `Port.parent` identifies a logical subinterface; logical interfaces cannot accept a physical cable.
- `attach` rejects occupied sockets, unknown/logical ports and same-device endpoints.
- `ping` walks a request path and a separate return path. A successful result requires both.
- `execute` is a simulated command parser. It never executes host commands.
- `checks` is the single chapter completion source. A configured professor snapshot is not itself a student completion.
- `parseSave` validates version, device fields, ports, settings and cable endpoint references before applying a save.

## Persistence and mode separation

The journey state now coordinates `phase`, `location`, `pending` invitation and `storyDone` chapter reveals. Runtime helper `sceneRows` separates L00's final civilian Pip exchange from the tutorial without rewriting extracted content. `JourneyPanel` renders invitations/completions, while `demo.ts` sequences Professor-only real actions. Numerical current attempts and best stars are persisted separately. Automatic dialogue checkpoints use `persist`; only the user's explicit `save` action awards the orientation save interaction.

Version 1 saves use separate localStorage keys for Student, Professor and Freeplay. Settings and safety acknowledgment are separate keys. Switching modes preserves the outgoing checkpoint and loads only the incoming mode's progression metadata. Chapter completion saves automatically; Pause offers manual checkpoints. No backend, login, network emulator or AI service exists.

## Rendering choices

WebGL, bounded camera movement, no physics engine. Curved cables are derived from actual endpoints. Shadows and low-poly meshes are intentionally modest. HTML labels use a single overlay to avoid multiple DOM-root teardown errors during scene changes. UI panels preserve the camera view and are independently dismissible; dialogue remains separate from SIGNAL and the tablet panel.

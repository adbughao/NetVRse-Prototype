# NETVRSE: The Unassigned

A fresh, local story-driven 3D networking RPG prototype. Created only from the supplied V3.2 workbook and the two attached briefs. No previous implementation or memory was read or reused.

## Run

Requires Node 22.12+ (tested with Node 24.22.1) and pnpm 11. Dependencies are already installed in this workspace.

```powershell
pnpm install
pnpm dev
```

Open http://127.0.0.1:5175. For an optimized offline-capable build:

On this Windows workspace you can also run `./Start-NetVRse.ps1`; it locates the installed Node runtime and starts the game using the already installed dependencies.

```powershell
pnpm build
pnpm preview
```

Open http://127.0.0.1:5176 once while online/local-server-connected. The production service worker caches the application and generated assets. Development mode does not install a service worker. Browser-local saves require the same browser and origin; ports 5175 and 5176 have separate storage.

## Play

- Begin your story: classroom, locked lab, arrival, Roleforge and scripted SIGNAL introduction, followed by the orientation.
- Right-drag to look; WASD/arrows to move; scroll to adjust view. Select a floor ring to teleport.
- Click characters to talk. Dialogue offers Previous, Next, minimize, restore and history.
- Tab opens the Tool Tablet. E opens the selected device or conversation. Y requests a scripted hint. Escape closes a panel or opens Pause.
- Take a cable from Cables; select two Ethernet sockets, either in the world or in the Device Inspector. Cable ends can be detached and placed again.
- Professor View opens any chapter or any of the 76 authored scenes and previews either ending. Its profile and save are separate from Student View.
- Professor playback starts manually and offers **Previous Step**, **Next Step**, **Play All**, **Pause**, **Stop & Inspect**, **Resume Demonstration** and **Restart Demonstration** for L00–L12. Reversible checkpoints preserve the real simulation and console; manual inspection edits require explicit restoration before resuming. Student saves and awards stay separate. See [manual playback](docs/PROFESSOR_MANUAL_PLAYBACK.md).
- Student training follows invitations: **Not Yet** keeps an invitation in SIGNAL; **Teleport to Training Grounds** confirms entry. Completion waits for **Return to Story**, and the next opportunity follows the authored mystery conversation. L00 returns to Pip in Concourse Plaza and is unscored.
- Freeplay supports a starter topology, empty sandbox, device spawning, position adjustments, cables, configuration, diagnostics, timer and independent saves.

## Generated assets

- `public/assets/models/`: eight self-contained procedural GLB characters: Pip, Kori, Swi, Roux, Dotti, Mira, Cael and Shade.
- `public/assets/characters/`: 55 standalone SVG portraits (11 identities × five expression variants), plus an asset manifest.
- In-game models: `src/components/World.tsx`. Portrait renderer: `src/components/Portrait.tsx`.
- Regenerate with `pnpm assets`. No external artwork, models, fonts, texture downloads or API keys are used.

## Checks

```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm validate:content
pnpm build
# Run while pnpm dev is serving:
pnpm test:e2e
```

Browser tests use installed Microsoft Edge with software WebGL. Set another installed Playwright browser channel in `playwright.config.ts` if needed.

## Scope

This is an educational browser prototype, not a complete Cisco emulator or a shipped Quest application. Every chapter has an interactive network fixture and mandatory state validators; all authored dialogue and script records are preserved. The implementation does **not** yet reproduce every lesson-specific event, UI detail, animation, or hardware model in the full GDD. See `docs/IMPLEMENTATION_STATUS.md` for the exact distinction between implemented mechanics, simplified models, conceptual demonstrations, and missing work.

The curriculum introduces Cisco 1 and Cisco 2 concepts. It does not replace full NetAcad instruction and contains no quizzes.

## Stack rationale

React 19 and React Three Fiber 9 follow the [official R3F compatibility guidance](https://r3f.docs.pmnd.rs/getting-started/installation). The Vite runtime requirement follows the [official Vite guide](https://vite.dev/guide/). pnpm's build approval uses its [current allowBuilds configuration](https://pnpm.io/cli/approve-builds). The dependency lockfile fixes the installed versions.

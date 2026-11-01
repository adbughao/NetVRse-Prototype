# Procedural asset registry

| Asset ID | Identity | Standalone model | Visual source |
|---|---|---|---|
| AS32-001 | Pip | `public/assets/models/pip.glb` | Orange courier clothes, goggles, satchel, MAC badge |
| AS32-002 | Kori | `public/assets/models/kori.glb` | Blue coat and IP envelope badge |
| AS32-003 | Swi | `public/assets/models/swi.glb` | Gray/teal operator, restrained expression |
| AS32-004 | Roux | `public/assets/models/roux.glb` | Navy navigator and map |
| AS32-005 | Dotti | `public/assets/models/dotti.glb` | Green registrar and address register |
| AS32-006 | Mira | `public/assets/models/mira.glb` | Purple archive keeper and book |
| AS32-007 | Cael | `public/assets/models/cael.glb` | Engineer, shared anatomy with Shade |
| AS32-007-SHADE | Shade | `public/assets/models/shade.glb` | Dark palette and fragmented mask |

All GLBs embed their geometry and materials. Units are meters. They are static, unrigged assets with named parts; idle motion in the browser is applied to the actor group. They have no external texture references. `scripts/export-models.mjs` recreates them using Three.js primitives.

55 SVG portraits cover the eight story characters plus SIGNAL, Professor and Student, with neutral, cheerful, concerned, surprised and tired variants. The current expression renderer differentiates emotional groups, so not every named variant has a unique drawing. Source: `cast.ts` and `Portrait.tsx`; manifest in the character asset directory.

In-game device visuals take `Device` and `Port` metadata. Physical sockets have stable device/interface IDs and deterministic world anchors. The model can be replaced while preserving `portPosition`, IDs, interaction callbacks and simulation records.

Implemented equipment silhouettes: desktop PC/monitor/keyboard/tower, Ethernet switches, routers, servers, access points, cable connectors and curved cables. Classroom furniture, courtyard architecture, trees, floor markers, training cube and Roleforge are procedural. Dedicated detailed laptop, mouse, patch panel, rack and all 144 workbook asset entries are not individually modeled.

No raster image generator, downloaded art, Blender file or external font was needed; the supplied brief explicitly requests code-generated geometry and SVG.

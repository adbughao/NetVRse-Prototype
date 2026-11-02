# Two-part lesson flow

L01–L12 now explicitly present Part 1 — Guided Teaching and Part 2 — Do It Yourself. L00 remains the existing unscored hands-on orientation.

Part 1 delivers the complete authored configuration solution through character/SIGNAL dialogue. It includes individual cable connectors, switch identity commands, changed interface fields, routing/DHCP commands, required communication tests and actual work-order verification. Ping and trace steps explain their purpose, name the source device and exact target address, and require a recorded successful console result plus a currently working simulated path.

Part 2 opens a fresh Work Order Board and broken network. It remains scored in Student mode and validator-driven. Restart DIY resets attempt counters and the network. Repeat Guided Teaching clears the current lesson cursor and completion flag and returns to Part 1. A previously solved practice network cannot earn an automatic DIY completion. Original story return and ending logic are preserved.

Professor View now has Preview guided teaching dialogue for L01–L12. This runs the same gated teaching flow without student saves or awards, and permits previewing DIY and repeating the lesson. Existing Solve It For Me playback is separate and remains available outside this preview.

Validation: 136 unit tests passed, including all-level teaching, DIY reset, retry and repeat behavior. The new L01 browser test configured the entire guided network through real UI controls, ran its commands and diagnostics, entered Part 2, then returned to Part 1. It also verified no student save was created in Professor preview. TypeScript and ESLint passed. This is not a manual browser playthrough of all twelve levels.

Remaining limits are in REQUIRED_TEACHING_DIALOGUE.md: some service/reporting interactions are grouped, advanced conceptual models are simplified, and the independent fixture is reset rather than assigned a new randomized addressing plan. No claim is made that every desired visual mini activity has been implemented.

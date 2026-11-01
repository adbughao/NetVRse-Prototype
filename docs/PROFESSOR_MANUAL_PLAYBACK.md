# Professor manual playback

In Professor View, enter a chapter and click **Solve It For Me**. This prepares a fresh demonstration and waits for **Next Step**. Nothing plays automatically until **Play All** is selected.

- **Next Step** applies one real simulated action and records its result.
- **Previous Step** restores the checkpoint before the current action, including network, console modes/output, objectives, held cable, dialogue and camera. Next reuses the saved next checkpoint, avoiding duplicate commands, cables and events. Previous is disabled at the first applied step; Restart reaches the initial state.
- **Play All** applies steps with a 1.6 second interval. **Pause** freezes that cursor.
- **Stop & Inspect** cancels playback at the last completed synchronous action. Move around and inspect the partial solution. The history retains every completed explanation and observed result.
- **Resume Demonstration** validates the current configuration against the saved checkpoint and returns to manual stepping. Configuration or CLI-mode edits require **Restore Demonstration Checkpoint** before resuming. Read-only inspection and learned ARP/MAC entries do not invalidate the checkpoint. Manual edits are never silently overwritten.
- **Restart Demonstration** recreates the original broken scenario.

All L00–L12 plans use the real simulator and mandatory validators. IOS commands have distinct generator selection, copy and execution steps. L12 exposes six fault inspections before its individually navigable repair actions. Device/port targets are highlighted in the world. Results include actual changed values, cable endpoints, link counts and console output. Completion is validator-driven, not assigned by the playback controller.

CLI, command generator, inspector, objectives, history and other tools are independent windows. Each can be moved, resized, minimized, focused or closed. Window geometry is saved locally; Tool Tablet offers Reset Window Layout. Checkpoint restoration preserves additional inspection windows opened by the professor.

Professor state and save use the Professor profile. Playback never writes the student's save, scores or ratings. Demonstrations are session-local: refreshing the browser does not restore the playback cursor or checkpoint history.

This revision implements manual Professor playback and its supporting window system. The broader attached cinematic, queued Roleforge choreography and complete progressive student-teaching framework are separate remaining work; this change does not claim those systems are complete.

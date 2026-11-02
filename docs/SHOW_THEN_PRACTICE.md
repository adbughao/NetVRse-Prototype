# Professor-style demonstrations in teaching dialogue

The first L01–L12 teaching run now requires three connected stages inside the existing two-part level structure:

1. Part 1: SIGNAL demonstrates the actual solution using the Professor solver's existing `plan(level)` action functions. It opens windows, selects devices/ports, prepares/copies/executes commands, connects cables and changes the live simulator. Step explanations and actual checkpoint differences show what happened. The initial work-order action omits Professor's attempt-start call so student practice remains unscored.
2. Part 1: after the demonstration ends, Now let me try restores its starting network, console, quest state and view. The player repeats the required actions through the gated teaching conversation. Observing the guide never satisfies those practice steps.
3. Part 2: after guided practice and real checks pass, DIY starts from a fresh authored fixture and uses existing scoring/validation.

Demonstration controls: Next/Previous, Play, Pause, Stop & Inspect and explicit checkpoint restoration after inspection edits. Replaying snapshots avoids duplicate cables or commands. The instructional window sits beside configuration windows; the current device/port and relevant console/generator are highlighted. Tools stay inspectable. Student autosaving is suspended during temporary demonstration state; no student score or award is recorded. Changing scenario or explicitly repeating teaching cancels and restores the current demonstration first.

Professor Preview uses the same teaching demonstration but retains the Professor profile. Ordinary Professor autoplay is prevented from running into a same-level teaching preview. L00 retains its existing orientation tutorial.

Tests cover real action execution and solved mandatory checks for all L01–L12 demonstrations, save isolation, rollback before student practice, incomplete-demonstration lockout, pause/previous/edit detection/cancel, and remembered completed lessons. The full L01 browser test watches all demonstration actions, restores the network, configures it again through actual UI controls, enters DIY and returns to teaching. Six additional browser regressions cover ordinary Professor playback, story return/invitations, student controls, teaching action gates and window interaction.

Playback cursor/checkpoint history is session-local. Reloading during a demonstration returns to the saved pre-demonstration lesson rather than restoring temporary solver state. The underlying advanced network models and some grouped service/reporting instructions retain their earlier documented prototype limits. This revision adds real demonstrations rather than replacing those simulation models.

import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { checks } from '../engine/gameplay';
export function ManualDemoControls() {
  const s = useGame(),
    d = useDemo();
  if (s.mode !== 'professor' || s.screen !== 'game' || !['training', 'completion'].includes(s.journey.phase))
    return null;
  const valid = d.scenarioLevel === s.level,
    step = d.steps[Math.max(0, d.index - 1)] || d.steps[0];
  return (
    <aside className="demo-playback" aria-label="Professor demonstration controls">
      <b>
        PROFESSOR DEMONSTRATION · {s.level} · {d.status.toUpperCase()}
      </b>
      <p role="status">
        {d.steps.length
          ? `Step ${Math.max(1, d.index)} of ${d.steps.length}`
          : 'Choose Solve It For Me to prepare a manual demonstration.'}
      </p>
      {step && (
        <>
          <h3>{d.index ? d.label : `Next: ${d.steps[0].label}`}</h3>
          <p>
            <strong>{step.speaker}:</strong> {step.explanation}
          </p>
          <p className="demo-result">
            <b>Actual result</b>
            <br />
            {d.result}
          </p>
        </>
      )}
      <div className="chips">
        <button onClick={d.start} disabled={d.running}>
          Solve It For Me
        </button>
        <button onClick={d.previous} disabled={!valid || d.index <= 1}>
          Previous Step
        </button>
        <button
          onClick={d.next}
          disabled={!valid || !d.steps.length || d.index >= d.steps.length || d.needsRestore}
        >
          Next Step
        </button>
        <button
          onClick={d.play}
          disabled={!valid || !d.steps.length || d.index >= d.steps.length || d.needsRestore}
        >
          Play All
        </button>
        <button onClick={d.pause} disabled={!d.steps.length}>
          Pause
        </button>
        <button onClick={d.stopInspect} disabled={!d.steps.length}>
          Stop &amp; Inspect
        </button>
        <button onClick={d.restart} disabled={!valid}>
          Restart Demonstration
        </button>
      </div>
      {d.status === 'inspecting' && (
        <div className="response">
          <b>Free inspection mode</b>
          <p>
            Last completed step: {d.index ? d.label : 'None'}. Move freely, inspect settings and open more
            windows. No further actions run automatically.
          </p>
          <p>
            Current required checks:{' '}
            {checks(s.level, s.network, s.events, s.report).filter((c) => c.pass).length}/
            {checks(s.level, s.network, s.events, s.report).length} verified.
          </p>
          <button onClick={d.resume}>Resume Demonstration</button>
          {d.needsRestore && (
            <>
              <p>Your manual edits differ from the checkpoint. They have not been overwritten.</p>
              <button onClick={d.restore}>Restore Demonstration Checkpoint</button>
            </>
          )}
        </div>
      )}
      <details>
        <summary>Step history and playback options</summary>
        <button onClick={d.replay} disabled={!valid || !d.index}>
          Replay Step
        </button>
        <button onClick={d.skip} disabled={!valid || !d.steps.length || d.needsRestore}>
          Skip Animation
        </button>
        <button onClick={d.reset}>Reset Scenario</button>
        <ol>
          {d.history.map((h, i) => (
            <li key={h.id} className={i === d.index - 1 ? 'history-highlight' : ''}>
              <b>
                {i + 1}. {h.label}
                {i >= d.index ? ' (not currently applied)' : ''}
              </b>
              <p>
                {h.speaker}: {h.explanation}
              </p>
              <pre>{h.result}</pre>
            </li>
          ))}
        </ol>
      </details>
    </aside>
  );
}

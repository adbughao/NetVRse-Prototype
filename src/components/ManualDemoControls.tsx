import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { checks } from '../engine/gameplay';
import { useState } from 'react';
export function ManualDemoControls() {
  const s = useGame(),
    d = useDemo();
  const [compact, setCompact] = useState(false);
  if (s.mode !== 'professor' || s.screen !== 'game' || !['training', 'completion'].includes(s.journey.phase))
    return null;
  if (s.teachingPreview)
    return (
      <aside
        className="demo-playback"
        aria-label="Professor demonstration controls"
        style={{
          left: 'auto',
          right: 18,
          top: 84,
          bottom: 'auto',
          width: 240,
          maxHeight: 'calc(100vh - 340px)',
        }}
      >
        <b>PROFESSOR TOOLS · {s.level}</b>
        <button
          onClick={() => setCompact(!compact)}
          aria-label={compact ? 'Expand Professor tools' : 'Minimize Professor tools'}
        >
          {compact ? '+' : '−'}
        </button>
        {!compact && (
          <>
            <p>The same teaching lesson as Student View is active.</p>
            <button onClick={d.start}>Solve It For Me</button>
            <button onClick={() => s.open('professor')}>Choose chapter / scene</button>
          </>
        )}
      </aside>
    );
  const valid = !s.teachingPreview && d.scenarioLevel === s.level,
    step = d.steps[Math.max(0, d.index - 1)] || d.steps[0];
  return (
    <aside className="demo-playback" aria-label="Professor demonstration controls">
      <b>
        PROFESSOR DEMONSTRATION · {s.level} · {s.teachingPreview ? 'GUIDED TEACHING' : d.status.toUpperCase()}
      </b>
      <p role="status">
        {s.teachingPreview
          ? 'Student teaching dialogue is active. Solve It For Me opens manual or automatic playback.'
          : d.steps.length
            ? `Step ${Math.max(1, d.index)} of ${d.steps.length}`
            : 'Choose Solve It For Me to prepare a manual demonstration.'}
      </p>
      {!s.teachingPreview && step && (
        <>
          <h3>{d.index ? d.label : `Next: ${d.steps[0].label}`}</h3>
          <p style={{ whiteSpace: 'pre-line' }}>
            <strong>{step.speaker}:</strong> {step.explanation}
          </p>
          <p className="demo-result">
            <b>Actual result</b>
            <br />
            {d.result}
          </p>
        </>
      )}
      {!d.running && valid && d.steps[d.index] && (
        <details open>
          <summary>Before the next action: {d.steps[d.index].label}</summary>
          <p style={{ whiteSpace: 'pre-line' }}>{d.steps[d.index].explanation}</p>
        </details>
      )}
      <div className="chips">
        <button onClick={d.start} disabled={d.running}>
          Solve It For Me
        </button>
        {s.teachingPreview && (
          <span>
            The same guided lesson as Student View is active. Solve It For Me switches to Professor playback.
          </span>
        )}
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
        <button onClick={d.pause} disabled={!valid || !d.steps.length}>
          Pause
        </button>
        <button onClick={d.stopInspect} disabled={!valid || !d.steps.length}>
          Stop &amp; Inspect
        </button>
        <button onClick={d.restart} disabled={!valid}>
          Restart Demonstration
        </button>
      </div>
      {!s.teachingPreview && d.status === 'inspecting' && (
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

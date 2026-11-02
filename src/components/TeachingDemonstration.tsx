import { useGame } from '../store';
import { useTeachingDemo } from '../engine/teachingDemo';
import { currentTeaching } from '../engine/teachingConversation';
import { WindowFrame } from './WindowFrame';
import { Portrait } from './Portrait';
import { EarlierSkills } from './EarlierSkills';
export function TeachingDemonstration() {
  const s = useGame(),
    d = useTeachingDemo(),
    step = d.steps[Math.max(0, d.index - 1)];
  return (
    <WindowFrame
      label="SIGNAL guided teaching dialogue"
      className="signal-message"
      style={{ left: 18, top: 110, transform: 'none', width: 315, maxHeight: 'calc(100vh - 200px)' }}
      activationKey={`show:${d.index}:${d.active}`}
    >
      <header>
        <b>SIGNAL · WATCH ME, THEN TRY IT</b>
      </header>
      <strong>PART 1 OF 2 — GUIDED TEACHING</strong>
      {s.level === 'L01' && <small>L01 hands-on lab v2</small>}
      <Portrait speaker="SIGNAL" size={64} />
      <EarlierSkills />
      {!d.active ? (
        <>
          <p style={{ whiteSpace: 'pre-line' }}>{currentTeaching(s)?.text}</p>
          <p>
            First, watch me solve this work order using the actual devices, cables, console and Command
            Generator. I’ll explain each action and show what changes. Then I’ll restore the starting network
            so you can repeat the work with my step-by-step conversation.
          </p>
          <button onClick={d.start}>Show me how — start demonstration</button>
        </>
      ) : (
        <>
          <small>
            Demonstration step {Math.max(1, d.index)} of {d.steps.length}
          </small>
          <h3>{step?.label || 'Ready to demonstrate'}</h3>
          <p style={{ whiteSpace: 'pre-line' }}>
            <b>SIGNAL:</b>{' '}
            {step?.explanation || 'Click Next demonstration step and watch the real interface.'}
          </p>
          <pre style={{ whiteSpace: 'pre-wrap' }} role="status">
            {d.result}
          </pre>
          {!d.playing && d.steps[d.index] && (
            <details open>
              <summary>Before the next action: {d.steps[d.index].label}</summary>
              <p style={{ whiteSpace: 'pre-line' }}>{d.steps[d.index].explanation}</p>
            </details>
          )}
          <div className="chips">
            <button disabled={d.index <= 1} onClick={d.previous}>
              Previous demonstration step
            </button>
            <button disabled={d.index >= d.steps.length || d.needsRestore} onClick={d.next}>
              Next demonstration step
            </button>
            <button disabled={d.index >= d.steps.length || d.needsRestore} onClick={d.play}>
              Play demonstration
            </button>
            <button onClick={d.pause}>Pause demonstration</button>
            <button onClick={d.stopInspect}>Stop &amp; inspect demonstration</button>
          </div>
          {d.inspecting && (
            <p>
              Automatic playback stopped. Inspect the current devices and windows; the completed actions
              remain visible.
            </p>
          )}
          {d.needsRestore && <button onClick={d.restoreCurrent}>Restore demonstration checkpoint</button>}
          <button disabled={d.index !== d.steps.length || d.needsRestore} onClick={d.finish}>
            Now let me try — restore practice network
          </button>
          <p>
            The displayed actions are real simulation changes. They do not count as your hands-on practice or
            earn student points. Your practice starts from its original checkpoint.
          </p>
        </>
      )}
    </WindowFrame>
  );
}

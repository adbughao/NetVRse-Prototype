import { useState } from 'react';
import { useGame } from '../store';
import { currentTeaching, teachingLines } from '../engine/teachingConversation';
import { WindowFrame } from './WindowFrame';
import { Portrait } from './Portrait';
import { useTeachingDemo, demonstrationEvent } from '../engine/teachingDemo';
import { TeachingDemonstration } from './TeachingDemonstration';
import { useWindows } from '../windows';
import { EarlierSkills } from './EarlierSkills';
import { LearningText, ActionSteps } from './LearningText';
export function TeachingConversation() {
  useWindows();
  const demonstration = useTeachingDemo();
  const s = useGame(),
    [review, setReview] = useState(false),
    line = currentTeaching(s),
    all = teachingLines(s.level);
  if (line && (demonstration.active || !s.events.includes(demonstrationEvent(s.level))))
    return <TeachingDemonstration />;
  return (
    <WindowFrame
      label="SIGNAL guided teaching dialogue"
      className="signal-message"
      style={{ top: 95, maxHeight: 'calc(100vh - 210px)', width: 600, overflow: 'auto' }}
      activationKey={line?.id || 'ready'}
    >
      <header>
        <b>{line?.speaker || 'SIGNAL'} · GUIDED CONVERSATION</b>
        <button onClick={() => setReview(!review)}>Reread conversation</button>
      </header>
      <strong>{line ? 'PART 1 OF 2 — GUIDED TEACHING' : 'PART 2 OF 2 — DO IT YOURSELF'}</strong>
      {s.teachingPreview && <small>Professor preview — student saves and awards are separate.</small>}
      <EarlierSkills />
      {line ? (
        <>
          <Portrait speaker={line.speaker} size={64} />
          <LearningText text={line.text} />
          {line.objective && <b>Current objective: {line.objective}</b>}
          {s.level === 'L01' && <small>L01 hands-on lab v2 · every action is taught separately</small>}
          <h3>Do this now</h3>
          <ActionSteps text={line.action} />
          <p role="status">
            {line.valid(s)
              ? line.result
              : 'I’m waiting for you to perform this action. The lesson will stay here while you work.'}
          </p>
          {line.target && s.network.devices.some((d) => d.id === line.target) && (
            <button onClick={() => s.select(line.target!)}>Show {line.target}</button>
          )}
          <button onClick={() => s.open('work')}>Open work order / help</button>
          <div className="chips" aria-label="Help for this teaching step">
            {['Light clue', 'Medium guidance', 'Direct answer'].map((label, i) => (
              <button key={label} onClick={() => s.hint(i + 1, 'teaching-step')}>
                {label} · Free
              </button>
            ))}
          </div>
          <button disabled={!line.valid(s)} onClick={s.next}>
            Next instruction →
          </button>
          <small>
            Teaching step {all.indexOf(line) + 1} of {all.length}. Guided practice is unscored.
          </small>
        </>
      ) : (
        <>
          <h2>NOW YOUR TURN!</h2>
          <p>
            You completed the guided conversation and its practical checks. Begin a fresh work order and apply
            those skills independently.
          </p>
          <button onClick={s.beginAttempt}>Begin Do It Yourself</button>
          <button onClick={s.repeatTeaching}>Repeat guided teaching first</button>
        </>
      )}
      {review && (
        <details open>
          <summary>Completed teaching dialogue</summary>
          {all
            .filter((x) => s.events.includes(x.id))
            .map((x) => (
              <article key={x.id}>
                <b>{x.speaker}</b>
                <LearningText text={x.text} />
                <ActionSteps text={x.action} />
                <p>{x.result}</p>
              </article>
            ))}
        </details>
      )}
    </WindowFrame>
  );
}

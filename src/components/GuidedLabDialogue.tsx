import { useEffect, useMemo, useState } from 'react';
import { useGame } from '../store';
import { solutionGuide } from '../engine/solutionGuide';
export function GuidedLabDialogue() {
  const s = useGame(),
    steps = useMemo(() => solutionGuide(s.level), [s.level]),
    [index, setIndex] = useState(0),
    [review, setReview] = useState(false);
  useEffect(() => {
    setIndex(0);
    setReview(false);
  }, [s.level]);
  if (s.mode !== 'student' || s.attemptActive) return null;
  const step = steps[index];
  if (!step)
    return (
      <section className="work-brief">
        <h3>SIGNAL · Configuration walkthrough reviewed</h3>
        <p>
          Now verify every remaining work-order result. A configuration matching this guide alone does not
          prove successful communication or complete the mission.
        </p>
        <button onClick={() => s.open('journey')}>Observe the current network</button>
        <button onClick={() => setIndex(0)}>Review configuration steps</button>
      </section>
    );
  const pass = step.valid(s.network);
  return (
    <section className="work-brief" aria-label="SIGNAL guided lab dialogue">
      <h3>
        SIGNAL · Guided lab · {index + 1} of {steps.length}
      </h3>
      <p>
        <strong>Why this matters:</strong> {step.why}
      </p>
      <h4>Current action · {step.device}</h4>
      <pre style={{ whiteSpace: 'pre-wrap' }}>{step.action}</pre>
      <p>
        <strong>Expected result:</strong> {step.expected}
      </p>
      <p role="status">
        {pass
          ? 'The current simulator settings pass this step. Read the result, then continue.'
          : 'Waiting for the required real configuration. Next instruction remains locked.'}
      </p>
      <button
        onClick={() => {
          if (s.network.devices.some((d) => d.id === step.device)) s.select(step.device);
          else s.open('work');
        }}
      >
        Inspect target
      </button>
      <button onClick={() => setReview(!review)}>Reread / review steps</button>
      <button disabled={!pass} onClick={() => setIndex(index + 1)}>
        Explain result and continue
      </button>
      {review && (
        <ol>
          {steps.slice(0, index + 1).map((x) => (
            <li key={x.id}>
              <b>{x.device}</b>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{x.action}</pre>
              <p>{x.why}</p>
            </li>
          ))}
        </ol>
      )}
      <p>
        This sequence uses real configuration checks. It does not replace the work order’s communication and
        service tests.
      </p>
    </section>
  );
}

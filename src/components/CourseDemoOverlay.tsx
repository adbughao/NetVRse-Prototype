import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useCourseDemo, COURSE_LEVELS, freeplayShowcase } from '../engine/courseDemo';
import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { LearningText } from './LearningText';
export function CourseDemoOverlay() {
  const c = useCourseDemo(), d = useDemo(), s = useGame();
  const [rect, setRect] = useState({ x: 24, y: 72, width: 680, height: 560 });
  const interaction = useRef<{ kind: 'drag' | 'resize'; startX: number; startY: number; x: number; y: number; width: number; height: number } | null>(null);
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const start = interaction.current;
      if (!start) return;
      if (start.kind === 'drag') {
        setRect(current => ({ ...current, x: Math.max(8, Math.min(window.innerWidth - current.width - 8, start.x + event.clientX - start.startX)), y: Math.max(8, Math.min(window.innerHeight - current.height - 8, start.y + event.clientY - start.startY)) }));
      } else {
        setRect(current => ({ ...current, width: Math.max(380, Math.min(window.innerWidth - current.x - 8, start.width + event.clientX - start.startX)), height: Math.max(300, Math.min(window.innerHeight - current.y - 8, start.height + event.clientY - start.startY)) }));
      }
    };
    const stop = () => { interaction.current = null; };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', stop); };
  }, []);
  useEffect(() => {
    if (!c.active || !c.running) return;
    const timer = window.setInterval(() => {
      if (c.phase === 'levels' && useDemo.getState().status === 'complete') c.advanceLevel();
      else if (c.phase === 'freeplay') c.advanceFreeplay();
    }, c.phase === 'freeplay' ? 3800 : 1900);
    return () => window.clearInterval(timer);
  }, [c.active, c.running, c.phase, c.advanceLevel, c.advanceFreeplay]);
  if (!c.active) return null;
  const currentLevel = c.phase === 'levels' ? COURSE_LEVELS[c.levelIndex] : 'FREEPLAY';
  const isComplete = c.phase === 'complete';
  const demoStep = d.steps[Math.min(Math.max(d.index, 0), Math.max(d.steps.length - 1, 0))];
  const beginMove = (event: ReactPointerEvent<HTMLElement>, kind: 'drag' | 'resize') => {
    if (kind === 'drag' && (event.target as HTMLElement).closest('button')) return;
    interaction.current = { kind, startX: event.clientX, startY: event.clientY, ...rect };
    event.preventDefault();
  };
  return (
    <aside className="course-demo-overlay" style={{ left: rect.x, top: rect.y, width: rect.width, height: rect.height }} aria-label="Full course professor demonstration">
      <header className="course-demo-drag-handle" onPointerDown={event => beginMove(event, 'drag')}>
        <div><span>PROFESSOR FULL-COURSE DEMO</span><h2>{currentLevel} {c.phase === 'levels' ? `· ${c.levelIndex + 1} of ${COURSE_LEVELS.length}` : ''}</h2></div>
        <button aria-label="Exit full course demo" onClick={c.exit}>×</button>
      </header>
      <div className="course-demo-caption" role="status"><b>CAPTION</b><LearningText text={c.caption} /></div>
      <div className="course-demo-objective"><b>OBJECTIVE</b><p>{c.objective}</p></div>
      {c.phase === 'levels' && d.steps.length > 0 && <p className="course-demo-step">{d.status === 'complete' ? 'Level demonstration complete. Next will stitch into the following level.' : `Step ${Math.min(d.index + 1, d.steps.length)} of ${d.steps.length}: ${d.label || d.steps[d.index]?.label}`}</p>}
      {c.phase === 'levels' && demoStep && <section className="course-demo-action"><b>WHAT IS HAPPENING NOW</b><h3>{demoStep.label}</h3><LearningText text={demoStep.explanation} /><small>{d.result || 'The next action is ready.'}</small></section>}
      {c.phase === 'freeplay' && <p className="course-demo-step">Freeplay showcase {Math.min(c.freeplayIndex + 1, freeplayShowcase.length)} of {freeplayShowcase.length}</p>}
      <section className="course-demo-controls">
        <button onClick={c.play} disabled={c.running || isComplete}>▶ Play All</button>
        <button onClick={c.pause} disabled={!c.running}>Ⅱ Pause</button>
        <button onClick={c.nextStep} disabled={c.running || isComplete}>Next Step →</button>
        {c.phase === 'levels' && <button onClick={c.skipLevel} disabled={c.running || isComplete}>Skip Level</button>}
        <button onClick={c.restart}>Restart Demo</button>
      </section>
      <section className="course-demo-coverage" aria-label="Course demo coverage"><b>DEMO COVERAGE</b><span>{c.completedLevels.length} of {COURSE_LEVELS.length} levels presented</span><div>{COURSE_LEVELS.map((level, index) => <i key={level} className={c.completedLevels.includes(level) ? 'done' : index === c.levelIndex && c.phase === 'levels' ? 'current' : ''}>{level}</i>)}</div></section>
      <details open className="course-demo-controls-help"><summary>Meta Quest 2 and keyboard controls used</summary><ul><li><b>Quest controller:</b> trigger selects UI; thumbstick moves or teleports; grip grabs cables/devices; A/primary button confirms; B/secondary button backs out or pauses.</li><li><b>Desktop keyboard:</b> WASD moves, mouse aims, E interacts, Tab opens Tool Tablet, Enter advances dialogue, Escape opens Pause.</li><li><b>Professor pacing:</b> Play All runs the stitched course; Pause freezes it; Next Step performs one real demonstration action; captions remain visible.</li></ul></details>
      {isComplete && <p className="course-demo-complete">All levels and the Freeplay showcase have been demonstrated. The student campaign and scores were not changed.</p>}
      {s.notice && <small className="course-demo-notice">{s.notice}</small>}
      <span className="course-demo-resize-handle" onPointerDown={event => beginMove(event, 'resize')} aria-label="Resize professor demo window" />
    </aside>
  );
}

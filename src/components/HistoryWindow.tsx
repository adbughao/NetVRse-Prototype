import { useRef, useState } from 'react';
import { useGame, story } from '../store';
import { Portrait } from './Portrait';
export function HistoryWindow() {
  const s = useGame(),
    refs = useRef<Record<string, HTMLElement | null>>({}),
    [highlight, setHighlight] = useState('');
  const rows = story.dialogue.filter((d) => s.history.includes(d.id));
  const jump = (session: boolean) => {
    const match = rows.filter((d) => (session ? d.scene === s.scene : d.level === s.level)).at(-1);
    if (match) {
      setHighlight(match.id);
      refs.current[match.id]?.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
  };
  return (
    <>
      <nav className="chips">
        <button onClick={() => jump(false)}>Jump to Current Level</button>
        <button onClick={() => jump(true)}>Jump to Current Session</button>
        <button
          onClick={() => {
            s.restore();
            window.dispatchEvent(new Event('netvrse-focus-dialogue'));
          }}
        >
          Return to Active Dialogue
        </button>
      </nav>
      {!rows.length && <p>No conversations read yet.</p>}
      {rows.map((d, i) => (
        <div key={d.id}>
          {rows[i - 1]?.level !== d.level && <h3>Level {d.level}</h3>}
          {rows[i - 1]?.scene !== d.scene && <h4>Session / Scene {d.scene}</h4>}
          <article
            ref={(el) => {
              refs.current[d.id] = el;
            }}
            className={`history-entry ${highlight === d.id ? 'history-highlight' : ''}`}
          >
            <Portrait speaker={d.speaker} emotion={d.emotion} size={48} />
            <div>
              <b>
                {d.speaker} · {d.emotion}
              </b>
              <p>{d.text}</p>
            </div>
          </article>
        </div>
      ))}
    </>
  );
}

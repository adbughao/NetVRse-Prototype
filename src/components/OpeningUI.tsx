import { useEffect, useState } from 'react';
import { useGame, story } from '../store';
import { useOpening } from '../opening';
import { WindowFrame } from './WindowFrame';
export function OpeningUI() {
  const s = useGame(),
    o = useOpening();
  const row = story.dialogue.filter((x) => x.scene === s.scene)[s.line];
  useEffect(() => {
    if (s.screen === 'game' && row?.id === 'DL-0007') {
      const t = setTimeout(() => s.next(), 2200);
      return () => clearTimeout(t);
    }
  }, [row?.id, s.screen]);
  const objective =
    s.scene === 'P2-S001'
      ? 'Listen to the lesson. You are seated at your workstation.'
      : s.scene === 'P2-S002'
        ? !s.events.includes('door-tried')
          ? 'Leave the laboratory: stand up and try the front door.'
          : !s.events.includes('screens-seen')
            ? 'Inspect the changing computer screens.'
            : 'Read the transfer notification.'
        : s.scene === 'P2-S003'
          ? 'Transfer in progress. Stay inside the data tunnel.'
          : s.scene === 'P2-S004'
            ? 'Meet Pip in the Central Nexus. Follow him to the Roleforge platform.'
            : s.scene === 'P2-S005'
              ? s.line < 4
                ? 'Wait for Pip’s assignment.'
                : 'Step onto the platform for your scan.'
              : 'Choose your name and meet SIGNAL.';
  return (
    <>
      {o.busy && <div className="travel-lock" aria-label="Transfer in progress" />}
      {s.scene.startsWith('P2-') && (
        <aside className="opening-objective">
          <small>CURRENT OBJECTIVE</small>
          <p>{objective}</p>
          <small>
            Right-drag to look · Click to interact
            {s.events.includes('stood') || !s.scene.startsWith('P2-S00') ? ' · WASD to move' : ''}
          </small>
          {s.scene === 'P2-S002' && (
            <p className="controller-prompt">
              {!s.events.includes('stood')
                ? 'Press right Trigger (or E) to stand up.'
                : `Aim: ${o.target || 'nothing selected'} · Press Trigger (E) to interact.`}
            </p>
          )}
        </aside>
      )}
      {s.scene === 'P2-S002' && s.events.includes('stood') && (
        <div className="interaction-reticle" aria-hidden="true">
          +
        </div>
      )}
      {o.named && s.scene === 'P2-S006' && s.line >= 1 && (
        <nav className="quickbar">
          <button onClick={() => s.open('signal')}>✦ SIGNAL</button>
          <button onClick={() => s.open('tablet')}>Tool Tablet</button>
          <button onClick={() => s.open('inventory')}>Cables</button>
          <button onClick={() => s.open('handbook')}>Handbook</button>
        </nav>
      )}
      {(s.scene === 'P2-S006' || !s.scene.startsWith('P2-')) && (
        <button className="signal-orb-button" aria-label="SIGNAL orb" onClick={s.restore}>
          ✦
        </button>
      )}
      {o.tunnel || s.scene === 'P2-S003' ? (
        <div className="transfer-text">
          TRANSFERRING<span>Registry connection · moving between worlds</span>
        </div>
      ) : null}
      {o.system && (
        <WindowFrame className="signal-message" label="SIGNAL notification">
          <header>
            <b>SIGNAL · SYSTEM NOTIFICATION</b>
          </header>
          <p>{o.system}</p>
          <button
            onClick={() => {
              useOpening.setState({ system: '' });
              s.event('transfer-notice');
              s.restore();
              s.next();
            }}
          >
            Acknowledge
          </button>
        </WindowFrame>
      )}
      <div
        style={{ transitionDuration: row?.id === 'DL-0007' || s.scene === 'P2-S002' ? '6s' : '1.4s' }}
        className={`story-fade ${o.fade ? 'black' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
export function SignalConversation({ text }: { text: string }) {
  const s = useGame(),
    o = useOpening();
  const [name, setName] = useState(o.name);
  return (
    <WindowFrame className="signal-message" label="SIGNAL dialogue" activationKey={`${s.scene}:${s.line}`}>
      <header>
        <b>✦ SIGNAL</b>
        <button aria-label="Close SIGNAL dialogue" onClick={s.minimize}>
          ×
        </button>
      </header>
      <small>PRIVATE SYSTEM INTERFACE</small>
      <p>{text.replaceAll('PLAYER_NAME', o.name || 'Player')}</p>
      {s.scene === 'P2-S006' && s.line === 0 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            o.setName(name);
            if (name.trim()) s.next();
          }}
        >
          <label>
            Your player name
            <input
              aria-label="Player name"
              maxLength={24}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <button disabled={!name.trim()}>Confirm name</button>
        </form>
      )}
      <footer>
        <button onClick={s.previous}>Previous</button>
        <button onClick={s.next}>Next →</button>
      </footer>
    </WindowFrame>
  );
}

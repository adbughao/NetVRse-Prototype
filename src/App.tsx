import { useWindows, visibleGeometry, type FloatingWindow } from './windows';
import { HistoryWindow } from './components/HistoryWindow';
import { TravelOverlay } from './components/TravelOverlay';
import { sceneRows } from './engine/storyFlow';
import { JourneyPanel } from './components/JourneyPanel';
import { DemoControls } from './components/DemoControls';
import { NetworkJourney } from './components/NetworkJourney';
import { PduPanel, PduRuntime } from './components/PduPanel';
import { DemoActionOverlay } from './components/DemoActionOverlay';
import { SignalConcepts } from './components/SignalConcepts';
import { TeachingConversation } from './components/TeachingConversation';
import {
  teachingActive,
  currentTeaching,
  teachingLines,
  teachingCompletionFlag,
} from './engine/teachingConversation';
import { useDemo } from './engine/demo';
import { useTeachingDemo, previewTeaching } from './engine/teachingDemo';
import { useOpening, toolsAvailable } from './opening';
import { OpeningUI, SignalConversation } from './components/OpeningUI';
import { WindowFrame } from './components/WindowFrame';
import { Registry, BeginnerGuide, CablePicker } from './components/ReferenceUI';
import { useEffect, useState } from 'react';
import { useGame, story, type Panel } from './store';
import { SubnetWorkspace, NumberWorkspace, GuidedExperiments } from './components/Activities';
import { World } from './components/World';
import { Portrait } from './components/Portrait';
import { DevicePanel } from './components/DevicePanel';
import { CourseDemoOverlay } from './components/CourseDemoOverlay';
import { useCourseDemo } from './engine/courseDemo';
import { MasterLevelGuide } from './components/MasterLevelGuide';
import { cast, character } from './content/cast';
import { checks, score } from './engine/gameplay';
import { linkUp, getPort, getDevice, ping, clone } from './engine/network';
import { makeScenario } from './engine/scenarios';
const titles: Record<string, string> = {
  pdu: 'PDU Simulation',
  journey: 'SIGNAL Network Journey',
  tablet: 'Tool Tablet',
  signal: 'SIGNAL System Window',
  device: 'Device Inspector',
  links: 'Link Inspector',
  inventory: 'Equipment Inventory',
  map: 'Network Map',
  handbook: 'Authority Handbook',
  history: 'Dialogue History',
  archive: 'Story Archive',
  chapters: 'Chapter Select',
  settings: 'Comfort & Settings',
  pause: 'Pause',
  results: 'Mission Results',
  professor: 'Guided Professor View',
  work: 'Work Order Board',
  cast: 'Registry Directory',
  guide: 'Professor Master Level Guide',
};
const tools: { id: Panel; icon: string; title: string; description: string }[] = [
  {
    id: 'pdu',
    icon: '✉',
    title: 'Send PDU / Simulation',
    description: 'Animate and inspect network packets in Freeplay',
  },
  {
    id: 'journey',
    icon: '↔',
    title: 'Network Journey',
    description: 'Inspect real communication layer by layer',
  },
  { id: 'work', icon: '▤', title: 'Work orders', description: 'Objectives and live checks' },
  { id: 'links', icon: '⌁', title: 'Link Inspector', description: 'Follow a physical connection' },
  { id: 'inventory', icon: '⊞', title: 'Inventory', description: 'Cables and equipment' },
  { id: 'map', icon: '⌘', title: 'Network Map', description: 'See the connected devices' },
  { id: 'handbook', icon: '▥', title: 'Handbook', description: 'A little guidance, anytime' },
  { id: 'history', icon: '◷', title: 'Conversations', description: 'Every line you have read' },
  { id: 'archive', icon: '◇', title: 'Story Archive', description: 'Scenes and discoveries' },
  { id: 'cast', icon: '♙', title: 'Registry', description: 'Meet the citizens of NetVRse' },
  {
    id: 'guide',
    icon: '☷',
    title: 'Professor Master Guide',
    description: 'Every level’s script, actions, answers and checks',
  },
];
export default function App() {
  const s = useGame();
  useEffect(() => {
    const query = new URLSearchParams(window.location.search),
      level = query.get('teaching-preview');
    if (level) previewTeaching(level, query.get('practice') === '1');
  }, []);
  useEffect(() => {
    const resize = () => {
      for (const w of useWindows.getState().items) useWindows.getState().update(w.id, visibleGeometry(w));
    };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const opening = useOpening();
  const windows = useWindows();
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).matches('input,textarea,select')) return;
      if (e.code === 'Tab') {
        e.preventDefault();
        s.action('tablet');
      }
      if (e.code === 'Escape') {
        s.open(s.panel ? null : 'pause');
      }
      if (e.code === 'KeyE') s.action('interact');
      if (e.code === 'KeyY') s.hint();
      if (e.code === 'Enter' && s.dialogue) s.next();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [s]);
  useEffect(() => {
    if (!s.timer) return;
    const interval = setInterval(() => useGame.setState((g) => ({ clock: g.clock + 1 })), 1000);
    return () => clearInterval(interval);
  }, [s.timer]);
  return (
    <div
      className={`app ${s.settings.contrast ? 'high-contrast' : ''}`}
      style={{ '--text-size': `${s.settings.text}px` } as React.CSSProperties}
    >
      <World />
      <DemoControls />
      <CourseDemoOverlay />
      {s.screen === 'game' && !s.scene.startsWith('P2-') && <TravelOverlay />}
      {s.screen === 'menu' ? (
        <MainMenu />
      ) : s.screen === 'safety' ? (
        <Safety />
      ) : (
        <>
          {!s.scene.startsWith('P2-') ? (
            <HUD />
          ) : (
            <>
              <header className="hud-header">
                <b>NETVRSE · THE UNASSIGNED</b>
                <button onClick={() => s.open('pause')}>Pause</button>
              </header>
              <OpeningUI />
            </>
          )}
          {s.dialogue && !opening.busy && <Dialogue />}
          {!s.dialogue && !opening.busy && (
            <button className="restore-dialogue" onClick={s.restore}>
              ◌ Restore conversation
            </button>
          )}
          {(s.settings.controllers || s.scene === 'P2-S002') && <Controllers />}
          {s.held && (
            <div className="cable-prompt">
              <span>⌁</span> Holding connector {s.held.side.toUpperCase()}
              <small>Select a free Ethernet socket in the world or Device Inspector.</small>
              <button onClick={() => useGame.setState({ held: null })}>Release</button>
            </div>
          )}
          {s.notice && (
            <div className="notice" role="status">
              <span>✧</span>
              {s.notice.includes('\n')
                ? `${s.notice.split('\n')[0]} — full instructions in Work Order Board.`
                : s.notice}
              <button aria-label="Dismiss notification" onClick={() => useGame.setState({ notice: '' })}>
                ×
              </button>
            </div>
          )}
        </>
      )}
      {windows.items.map((w) => !w.minimized && <PanelWindow key={`${w.id}-${windows.epoch}`} window={w} />)}
      <PduRuntime />
      <DemoActionOverlay />
      <nav className="window-taskbar">
        {windows.items.map((w) => (
          <button key={w.id} onClick={() => windows.focus(w.id)}>
            {w.minimized ? 'Restore' : 'Focus'} {w.tab || titles[w.kind]}
            {w.deviceId ? ' · ' + w.deviceId : ''}
          </button>
        ))}
      </nav>
    </div>
  );
}
function MainMenu() {
  const s = useGame(), course = useCourseDemo();
  return (
    <div className="main-menu">
      <header>
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
          <span className="brand-mark">N</span>NETVRSE<span className="edition">A STORY OF CONNECTION</span>
        </a>
        <button className="outline light" onClick={() => s.open('settings')}>
          ☼ Settings
        </button>
      </header>
      <div className="menu-copy">
        <div className="eyebrow">
          <span /> A NETWORKING RPG ADVENTURE
        </div>
        <h1>
          Every world
          <br />
          needs a <em>connection.</em>
        </h1>
        <p>
          You have no assigned role.
          <br />
          Maybe that’s what makes you different.
        </p>
        <div className="game-title">
          THE UNASSIGNED <span>01 — A NEW BEGINNING</span>
        </div>
        <button className="start-button" onClick={() => s.start('student')}>
          Begin your story <span>↗</span>
        </button>
        <div className="menu-secondary">
          <button onClick={() => s.load()}>
            Continue journey <span>→</span>
          </button>
          <button onClick={() => s.open('professor')}>
            Professor view <span>→</span>
          </button>
          <button onClick={() => s.start('freeplay', 'L00')}>
            Freeplay sandbox <span>→</span>
          </button>
          <button className="course-demo-menu" onClick={course.start}>
            Watch full professor course demo <span>▶</span>
            <small>All levels, captions, controls and Freeplay showcase</small>
          </button>
        </div>
      </div>
      <div className="menu-location">
        <span>01 / TRAINING GROUNDS</span>
        <b>A place to find your signal.</b>
        <p>
          Explore a world built on connections.
          <br />
          Learn by making them.
        </p>
      </div>
      <footer>
        <span>EXPLORE · REPAIR · DISCOVER</span>
        <small>Desktop prototype · Local saves · No account needed</small>
        <button onClick={() => s.open('cast')}>Meet the citizens ↗</button>
      </footer>
      {s.notice && <div className="menu-notice">{s.notice}</div>}
    </div>
  );
}
function Safety() {
  const [checked, setChecked] = useState(false);
  const s = useGame();
  return (
    <div className="modal-scrim">
      <section className="safety-card">
        <span className="eyebrow">BEFORE YOU STEP INSIDE</span>
        <h1>Find your comfort.</h1>
        <p>
          This desktop prototype simulates a future VR experience. VR can cause motion sickness. Take breaks
          and stop if you feel discomfort.
        </p>
        <p>
          If you are sensitive to flashing effects or have photosensitive epilepsy, use reduced effects. This
          build avoids flashing and forced camera motion.
        </p>
        <label className="toggle">
          <input
            type="checkbox"
            checked={!s.settings.motion}
            onChange={(e) => s.setSettings({ motion: !e.target.checked })}
          />{' '}
          Reduce motion and idle animation
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={s.settings.seated}
            onChange={(e) => s.setSettings({ seated: e.target.checked })}
          />{' '}
          Seated play
        </label>
        <label className="toggle">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} /> I have
          read the comfort guidance.
        </label>
        <button
          className="primary"
          disabled={!checked}
          onClick={() => {
            localStorage.setItem('netvrse-new-safety', 'yes');
            useGame.setState({ screen: 'game' });
          }}
        >
          Enter NetVRse →
        </button>
      </section>
    </div>
  );
}
function HUD() {
  const s = useGame(),
    level = story.levels.find((l) => l.id === s.level)!;
  const rows = checks(s.level, s.network, s.events, s.report),
    done = rows.filter((c) => c.pass).length;
  if (s.journey.location !== 'training' && !s.scene.startsWith('P2-'))
    return (
      <>
        <header className="hud-header">
          <b>NETVRSE · {s.journey.location.toUpperCase()}</b>
          <button onClick={() => s.open('pause')}>Pause</button>
        </header>
        <aside className="quest-tracker">
          <h2>
            {s.journey.phase === 'invitation'
              ? 'New training opportunity'
              : s.journey.phase === 'reveal'
                ? 'A connection restored. A mystery remains.'
                : 'Speak with the citizen'}
          </h2>
          <p>
            {s.journey.phase === 'invitation'
              ? 'SIGNAL has an invitation. Teleport when you are ready.'
              : 'Continue the authored conversation before the next training opportunity.'}
          </p>
          <button onClick={() => s.open('signal')}>Open SIGNAL</button>
        </aside>
        <nav className="quickbar">
          <button onClick={() => s.open('signal')}>SIGNAL</button>
          <button onClick={() => s.open('tablet')}>Tool Tablet</button>
        </nav>
      </>
    );
  return (
    <>
      <header className="hud-header">
        <div className="brand">
          <span className="brand-mark">N</span>NETVRSE<small>THE UNASSIGNED</small>
        </div>
        <div className="location-tag">
          <span>⌖</span>
          <div>
            {s.scene.startsWith('P2')
              ? 'THE BEGINNING'
              : s.level === 'L12'
                ? 'FORGOTTEN CAMPUS'
                : 'TRAINING GROUNDS'}
            <small>
              {s.scene} ·{' '}
              {s.mode === 'professor'
                ? 'GUIDED DEMONSTRATION'
                : s.mode === 'freeplay'
                  ? 'FREEPLAY'
                  : level.stage}
            </small>
          </div>
        </div>
        <button className="round" title="Pause" aria-label="Pause" onClick={() => s.open('pause')}>
          Ⅱ
        </button>
      </header>
      <aside className="quest-tracker">
        {teachingActive(s) && <button onClick={s.restore}>Focus guided dialogue</button>}
        <div className="eyebrow">
          {s.mode === 'freeplay' ? 'YOUR WORKSHOP' : 'ACTIVE CHAPTER'}
          <span>{s.level}</span>
        </div>
        <h2>{s.mode === 'freeplay' ? 'Make your own connections.' : titleCase(level.title)}</h2>
        <p>
          {s.mode === 'freeplay'
            ? 'Place devices, configure a network, and experiment freely.'
            : s.scene.startsWith('P2')
              ? 'Find out where you are. Follow the story to the Training Grounds.'
              : teachingActive(s)
                ? currentTeaching(s)?.action
                : rows.find((c) => !c.pass)?.label || 'The network is restored.'}
        </p>
        {s.mode !== 'freeplay' && (
          <>
            <div className="progress">
              <i style={{ width: `${rows.length ? (done / rows.length) * 100 : 0}%` }} />
            </div>
            <small>
              {done} / {rows.length} practical objectives
            </small>
          </>
        )}
        <button onClick={() => s.open('signal')}>
          Open SIGNAL <span>↗</span>
        </button>
      </aside>
      <nav className="quickbar" aria-label="Game tools">
        <button onClick={() => s.open('signal')} className="signal-icon" title="SIGNAL">
          ✧
        </button>
        <span />
        <button aria-label="Tool Tablet" onClick={() => s.open('tablet')}>
          <i>▤</i>Tool Tablet<kbd>TAB</kbd>
        </button>
        <button aria-label="Cables" onClick={() => s.open('inventory')}>
          <i>⌁</i>Cables
        </button>
        {s.mode === 'freeplay' && <button onClick={() => s.open('pdu')}>✉ Send PDU / Simulation</button>}
        <button onClick={() => s.open('handbook')}>
          <i>▥</i>Handbook
        </button>
        {s.mode === 'professor' && <button onClick={() => s.open('professor')}>Demo controls</button>}
      </nav>
      <div className="movement-help">
        <kbd>W A S D</kbd> move <span>·</span> Right-drag to look <span>·</span> Click to interact
      </div>
      {s.mode === 'freeplay' && (
        <div className="timer">
          <span>
            {Math.floor(s.clock / 60)}:{String(s.clock % 60).padStart(2, '0')}
          </span>
          <button onClick={() => useGame.setState({ timer: !s.timer })}>
            {s.timer ? 'Pause' : 'Start'} timer
          </button>
          <button onClick={() => useGame.setState({ clock: 0 })}>Reset</button>
        </div>
      )}
    </>
  );
}
function titleCase(s: string) {
  return s.toLowerCase().replace(/(^|[. ]+)\w/g, (m) => m.toUpperCase());
}
function Dialogue() {
  const s = useGame(),
    rows = sceneRows(s.scene, s.journey.phase),
    line = rows[s.line];
  if (
    teachingActive(s) ||
    ((s.mode === 'student' || s.teachingPreview) &&
      s.level !== 'L00' &&
      s.journey.phase === 'training' &&
      !s.attemptActive &&
      s.flags.includes(teachingCompletionFlag(s.level)))
  )
    return <TeachingConversation />;
  if (!line) return null;
  if (line.speaker === 'SIGNAL' || line.speaker === 'UNKNOWN SYSTEM VOICE')
    return <SignalConversation text={line.text} />;
  const c = character(line.speaker),
    isSignal = line.speaker === 'SIGNAL';
  return (
    <WindowFrame
      label="Story dialogue"
      activationKey={`${s.scene}:${s.line}`}
      className={`dialogue ${isSignal ? 'system-dialogue' : ''}`}
    >
      <div className="portrait-frame">
        <Portrait speaker={line.speaker} emotion={line.emotion} size={104} />
        <span>{line.emotion}</span>
      </div>
      <div className="dialogue-content">
        <div className="dialogue-heading">
          <div>
            <strong style={{ color: c.color }}>{line.speaker === 'STUDENT' ? 'YOU' : line.speaker}</strong>
            <span>{c.role}</span>
          </div>
          <div>
            <button title="Dialogue history" aria-label="Dialogue history" onClick={() => s.open('history')}>
              ◷
            </button>
            <button title="Minimize dialogue" aria-label="Minimize dialogue" onClick={s.minimize}>
              −
            </button>
          </div>
        </div>
        <p>
          {line.text.split(/(Ethernet|gateway|VLAN|DNS|DHCP|subnet mask|interface)/g).map((part, i) =>
            /^(Ethernet|gateway|VLAN|DNS|DHCP|subnet mask|interface)$/.test(part) ? (
              <button className="term" key={i} onClick={() => s.open('handbook')}>
                {part}
              </button>
            ) : (
              part
            ),
          )}
        </p>
        <div className="dialogue-nav">
          <button disabled={s.line === 0} onClick={s.previous}>
            ← Previous
          </button>
          <small>
            {String(s.line + 1).padStart(2, '0')} / {String(rows.length).padStart(2, '0')}
            <span> {s.scene}</span>
          </small>
          <button onClick={s.next}>
            {s.line === rows.length - 1 ? 'Continue' : 'Next'} <kbd>A</kbd> →
          </button>
        </div>
      </div>
    </WindowFrame>
  );
}
function PanelWindow({ window: w }: { window: FloatingWindow }) {
  const professorDemo = useDemo(),
    lessonDemo = useTeachingDemo();
  const demo = lessonDemo.active
    ? { target: lessonDemo.steps[Math.max(0, lessonDemo.index - 1)]?.target }
    : professorDemo;
  const s = useGame(),
    wm = useWindows();
  const active = Math.max(...wm.items.map((w) => w.z)) === w.z;
  const title =
    w.kind === 'device'
      ? `${w.deviceId} · ${w.tab === 'terminal' ? 'CLI / PC Console' : w.tab === 'generator' ? 'Command Generator' : 'Device Inspector'}`
      : titles[w.kind];
  return (
    <div
      className="panel-wrap"
      data-demo-device={w.deviceId}
      data-demo-panel={w.kind}
      style={{ zIndex: w.z }}
    >
      <WindowFrame
        label={title}
        windowId={w.id}
        style={{
          position: 'fixed',
          left: w.x,
          top: w.y,
          right: 'auto',
          bottom: 'auto',
          width: w.width,
          height: w.height,
          transform: 'none',
          zIndex: w.z,
        }}
        className={`floating-panel ${w.kind === 'signal' ? 'signal-panel' : ''} ${w.kind === 'device' ? 'wide' : ''} ${demo.target?.device === w.deviceId && demo.target?.control && ((demo.target.control === 'generator' && w.tab === 'generator') || (['execute', 'copy'].includes(demo.target.control) && w.tab === 'terminal')) ? 'demo-target-window' : ''}`}
      >
        <header className="panel-header">
          <div>
            <span className="eyebrow">
              {w.kind === 'signal' ? 'PRIVATE SYSTEM • SCRIPTED GUIDANCE' : 'NETVRSE AUTHORITY'}
            </span>
            <h2>{title}</h2>
          </div>
          <button className="round" aria-label={`Minimize ${title}`} onClick={() => wm.minimize(w.id)}>
            −
          </button>
          <button
            className="round"
            aria-label={active ? 'Close panel' : `Close ${title}`}
            onClick={() => wm.close(w.id)}
          >
            ×
          </button>
        </header>
        <div className="panel-body">
          <PanelContent kind={w.kind} deviceId={w.deviceId} tab={w.tab} />
        </div>
      </WindowFrame>
    </div>
  );
}
function PanelContent({
  kind,
  deviceId,
  tab,
}: {
  kind: Exclude<Panel, null>;
  deviceId?: string;
  tab?: string;
}) {
  const s = useGame();
  switch (kind) {
    case 'pdu':
      return <PduPanel />;
    case 'journey':
      return <NetworkJourney />;
    case 'tablet':
      return (
        <>
          <p className="muted">Your field companion. Everything you need, one connection at a time.</p>
          <button onClick={() => useWindows.getState().reset()}>Reset Window Layout</button>
          <label>
            Device for standalone tools
            <select value={s.selected} onChange={(e) => useGame.setState({ selected: e.target.value })}>
              <option value="">Choose a device</option>
              {s.network.devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.id}
                </option>
              ))}
            </select>
          </label>
          <button
            disabled={!s.selected}
            onClick={() => useWindows.getState().open('device', s.selected, 'terminal')}
          >
            Open standalone Console
          </button>
          <button
            disabled={!s.selected}
            onClick={() => useWindows.getState().open('device', s.selected, 'generator')}
          >
            Open standalone Command Generator
          </button>
          <div className="tool-grid">
            {tools
              .filter((t) => t.id !== 'pdu' || s.mode === 'freeplay' || s.teachingPreview || teachingActive(s))
              .map((t) => (
                <button key={t.id} onClick={() => s.open(t.id)}>
                  <i>{t.icon}</i>
                  <b>{t.title}</b>
                  <small>{t.description}</small>
                  <span>↗</span>
                </button>
              ))}
          </div>
        </>
      );
    case 'device':
      return <DevicePanel deviceId={deviceId} initialTab={tab} />;
    case 'signal':
      return <JourneyPanel />;
    case 'work':
      return <Objectives />;
    case 'links':
      return <Links />;
    case 'inventory':
      return <CablePicker />;
    case 'map':
      return <NetworkMap />;
    case 'handbook':
      return (
        <>
          <BeginnerGuide />
          <Handbook />
        </>
      );
    case 'history':
      return <HistoryWindow />;
    case 'archive':
      return <Archive />;
    case 'cast':
      return <Registry />;
    case 'guide':
      return <MasterLevelGuide />;
    case 'chapters':
      return <ChapterSelect />;
    case 'professor':
      return <Professor />;
    case 'settings':
      return <Settings />;
    case 'pause':
      return (
        <>
          <p>Your journey stays here while you take a breath.</p>
          <div className="menu-list">
            <button className="primary" onClick={() => s.open(null)}>
              Continue exploring →
            </button>
            <button onClick={s.save}>Save checkpoint</button>
            <button onClick={() => s.load(s.mode)}>Load checkpoint</button>
            <button onClick={() => s.open('chapters')}>Chapters</button>
            <button onClick={() => s.open('settings')}>Comfort & settings</button>
            <button
              onClick={() => {
                s.save();
                useWindows.setState({ items: [], drafts: {}, generators: {} });
                useGame.setState({ screen: 'menu', panel: null, dialogue: false });
              }}
            >
              Save & return to main menu
            </button>
          </div>
        </>
      );
    case 'results':
      return <Results />;
    default:
      return null;
  }
}
function Objectives() {
  const [hintTask, setHintTask] = useState('');
  const s = useGame(),
    level = story.levels.find((l) => l.id === s.level)!,
    rows = checks(s.level, s.network, s.events, s.report),
    selectedHintTask =
      (hintTask === 'teaching-step' && teachingActive(s)) || rows.some((c) => c.id === hintTask && !c.pass)
        ? hintTask
        : '';
  return (
    <>
      {(s.mode === 'student' || s.teachingPreview) && s.level !== 'L00' && (
        <div className="work-brief">
          <b>
            {s.attemptActive || s.flags.includes(teachingCompletionFlag(s.level))
              ? 'PART 2 OF 2 — DO IT YOURSELF'
              : 'PART 1 OF 2 — GUIDED TEACHING'}
          </b>
          <p>
            {s.attemptActive
              ? 'Repeat the techniques on this fresh work order. The level progresses only when the real checks pass. You can restart your attempt or repeat the teaching lesson.'
              : 'SIGNAL and the characters will walk you through the complete answer. Follow the current conversation and perform its required action before moving on.'}
          </p>
          {s.attemptActive && (
            <>
              <button onClick={s.retryAttempt}>Restart DIY attempt</button>
              <button onClick={s.repeatTeaching}>Repeat guided teaching</button>
            </>
          )}
        </div>
      )}
      {teachingActive(s) && (
        <div className="response">
          <b>Required guided conversation</b>
          <p>{currentTeaching(s)?.action}</p>
          <button onClick={s.restore}>Return to the current teaching dialogue</button>
        </div>
      )}
      {!s.attemptActive && <SignalConcepts />}
      {s.attemptActive && s.flags.includes(teachingCompletionFlag(s.level)) && (
        <details>
          <summary>Show previously learned teaching conversation</summary>
          {teachingLines(s.level).map((line) => (
            <article key={line.id}>
              <b>{line.speaker}</b>
              <p>{line.text}</p>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{line.action}</pre>
              <p>{line.result}</p>
            </article>
          ))}
        </details>
      )}
      {s.level !== 'L00' && !s.attemptActive && (
        <div className="response">
          <p>
            Guided practice is unscored. Complete the teaching conversation and its required practical checks
            before DIY.
          </p>
          <button
            disabled={
              (s.mode === 'student' || s.teachingPreview) &&
              !s.flags.includes(teachingCompletionFlag(s.level))
            }
            onClick={s.beginAttempt}
          >
            Begin Do It Yourself Mission
          </button>
        </div>
      )}
      <p>
        Current attempt:{' '}
        {s.attemptActive && s.level !== 'L00'
          ? Math.max(0, 100 - s.hints.reduce((a, b) => a + b * 5, 0) - s.invalid * 5)
          : 'Not Recorded'}{' '}
        · Best stars: {s.ratings[s.level] || 0}
      </p>
      <div className="quest-title">
        <span className="signal-glyph">✧</span>
        <div>
          <small>MAIN QUEST · FIND THE MISSING ENGINEER</small>
          <h3>{titleCase(level.title)}</h3>
        </div>
      </div>
      <p>{level.objective}</p>
      {s.level === 'L01' && (
        <div className="work-brief">
          Work order: connect PC-01 and PC-02 through SW-01. Set the switch hostname to <b>SW-LAB</b>, choose
          an admin secret, save the configuration, and send a message.
        </div>
      )}
      {s.level === 'L02' && (
        <div className="work-brief">
          Work order: both PCs belong to the /26 delivery network. Repair the physical path, apply its dotted
          mask, and observe source MAC learning after a ping.
        </div>
      )}
      {s.level === 'L03' && (
        <div className="work-brief">
          Two networks: 172.16.10.0/24 and 172.16.20.0/24. Inspect R1 to identify each LAN’s gateway. Restore
          both directions.
        </div>
      )}
      {s.level === 'L04' && <SubnetWorkspace />}
      {s.level === 'L02' && <NumberWorkspace />}
      <GuidedExperiments />
      {rows.map((c) => (
        <div className={`check-row ${c.pass ? 'passed' : ''}`} key={c.id}>
          <span>{c.pass ? '✓' : '○'}</span>
          <p>{c.label}</p>
        </div>
      ))}
      <div className="divider" />
      <label>
        Help with
        <select value={selectedHintTask} onChange={(e) => setHintTask(e.target.value)}>
          <option value="">
            {teachingActive(s) ? 'Current teaching action (automatic)' : 'Next unfinished objective'}
          </option>
          {teachingActive(s) && (
            <option value="teaching-step">Current teaching step: {currentTeaching(s)?.action}</option>
          )}
          {rows
            .filter((c) => !c.pass)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
        </select>
      </label>
      <div className="chips">
        {['Light', 'Medium', 'Direct'].map((label, i) => (
          <button key={label} onClick={() => s.hint(i + 1, selectedHintTask)}>
            {label} hint ·{' '}
            {s.mode === 'student' && s.attemptActive && s.level !== 'L00' ? `−${(i + 1) * 5} points` : 'Free'}
          </button>
        ))}
      </div>
      <p className="muted">
        {s.level === 'L00'
          ? 'Orientation is unscored. Explore and retry freely.'
          : 'Only practical DIY outcomes are scored. Hints cost 5 / 10 / 15 points. All mandatory checks must pass.'}
      </p>
      {s.notice && (
        <div className="response" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
          {s.notice}
        </div>
      )}
      {['L06', 'L12'].includes(s.level) && (
        <>
          <h3>Incident report</h3>
          <p>Record the symptom, hypothesis, test, change and verification on separate lines.</p>
          <textarea
            rows={7}
            value={s.report}
            onChange={(e) => {
              useGame.setState({ report: e.target.value });
              s.evaluate();
            }}
            placeholder={'Symptom: …\nHypothesis: …\nTest: …\nChange: …\nVerification: …'}
          />
        </>
      )}
      <button onClick={() => s.open('map')}>Inspect network map →</button>
    </>
  );
}
function Links() {
  const s = useGame();
  return (
    <>
      <p className="muted">Link status is calculated from actual endpoints and interface state.</p>
      {!s.network.cables.length && <p>No cables yet. Take an Ethernet cable from Inventory.</p>}
      {s.network.cables.map((c) => (
        <article className="link-card" key={c.id}>
          <div>
            <b>{c.id}</b>
            <span className={`status ${linkUp(s.network, c) ? 'up' : 'down'}`}>
              {linkUp(s.network, c) ? 'LINK UP' : 'LINK DOWN'}
            </span>
          </div>
          {(['a', 'b'] as const).map((side) => (
            <div className="endpoint" key={side}>
              <span>END {side.toUpperCase()}</span>
              <p>
                {c[side] ? `${c[side]!.device} / ${c[side]!.port}` : 'UNCONNECTED'}
                <small>
                  {c[side]
                    ? getPort(s.network, c[side]!)?.enabled
                      ? 'Interface enabled'
                      : 'Administratively disabled'
                    : 'Select a free Ethernet port to attach'}
                </small>
              </p>
              <button onClick={() => s.detach(c.id, side)}>{c[side] ? 'Detach' : 'Grab'}</button>
            </div>
          ))}
          <small>
            RJ45 · Ethernet ·{' '}
            {linkUp(s.network, c)
              ? 'Physical connection active. Test IP reachability separately.'
              : 'Check both connectors and administrative status.'}
          </small>
          {!c.a && !c.b && (
            <button
              onClick={() => {
                s.mutate((n) => {
                  n.cables = n.cables.filter((x) => x.id !== c.id);
                });
                if (s.held?.cable === c.id) useGame.setState({ held: null });
              }}
            >
              Return unused cable
            </button>
          )}
        </article>
      ))}
      <button className="primary" onClick={() => s.takeCable()}>
        Take another cable
      </button>
    </>
  );
}
function NetworkMap() {
  const s = useGame();
  const [source, setSource] = useState(s.network.devices.find((d) => d.kind === 'pc')?.id || ''),
    [target, setTarget] = useState(''),
    [result, setResult] = useState('');
  return (
    <>
      <div className="network-map">
        <svg viewBox="0 0 600 340" role="img" aria-label="Current physical topology">
          {s.network.cables
            .filter((c) => c.a && c.b)
            .map((c) => {
              const a = getDevice(s.network, c.a!.device),
                b = getDevice(s.network, c.b!.device);
              return (
                <line
                  key={c.id}
                  x1={300 + a.position[0] * 24}
                  y1={160 + a.position[2] * 26}
                  x2={300 + b.position[0] * 24}
                  y2={160 + b.position[2] * 26}
                  stroke={linkUp(s.network, c) ? '#73c6b3' : '#ba7156'}
                  strokeWidth="3"
                />
              );
            })}
          {s.network.devices.map((d) => (
            <g
              key={d.id}
              transform={`translate(${300 + d.position[0] * 24},${160 + d.position[2] * 26})`}
              onClick={() => s.select(d.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x="-28" y="-16" width="56" height="32" rx="6" fill="#193e49" stroke="#c8ae79" />
              <text textAnchor="middle" y="4" fill="#f2ead7" fontSize="10">
                {d.id}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <label>
        Source
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          {s.network.devices.map((d) => (
            <option key={d.id}>{d.id}</option>
          ))}
        </select>
      </label>
      <label>
        Destination address
        <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="IPv4 or IPv6" />
      </label>
      <button
        className="primary"
        onClick={() => {
          let success = false;
          s.mutate((n) => {
            const r = ping(n, source, target);
            success = r.ok;
            setResult(`${r.message}\n${r.path.join(' → ')}`);
          });
          if (success) s.event('network-test');
        }}
      >
        Send packet
      </button>
      {result && <pre className="response">{result}</pre>}
      <h3>Workstations</h3>
      <div className="chips">
        {s.network.devices.map((d) => (
          <button key={d.id} onClick={() => s.select(d.id)}>
            {d.id}
          </button>
        ))}
      </div>
    </>
  );
}
const glossary: Record<string, string> = {
  Ethernet:
    'A local-network technology. A cable joins two compatible physical interfaces. A live link does not guarantee correct IP configuration.',
  port: 'A physical port is a socket for a connector. An application port is a number used by a transport protocol; it is not a physical socket.',
  interface:
    'A physical or logical connection through which a device communicates. Interfaces have administrative and operational state.',
  gateway:
    'A host sends traffic for a remote subnet to an on-link router. The router also needs a route toward the destination, and the reply needs a return route.',
  VLAN: 'A VLAN separates Layer 2 broadcast domains. Access ports carry one VLAN. Trunks carry an allowed set; native VLAN traffic is untagged.',
  DNS: 'DNS maps a hostname to an address. A valid answer can still point at the wrong server. Test DNS separately from IP connectivity and HTTP.',
  DHCP: 'DHCP allocates unique addresses from a pool. Exclusions reserve addresses. A relay forwards client requests from another subnet to a reachable server.',
  'subnet mask':
    'A contiguous set of network bits separates the network portion from the host portion. /26 has mask 255.255.255.192 and 62 conventional usable host addresses.',
  'MAC learning':
    'A switch learns the source MAC on the ingress port within its VLAN. Unknown unicast is flooded only within that VLAN.',
  'IOS modes':
    'User EXEC: >. Privileged EXEC: #. Global configuration: (config)#. Interface configuration: (config-if)#. Commands must be used in the correct work area.',
  'static route':
    'A route gives a destination network, mask or prefix length, and next hop. The most specific matching route is chosen. A request route alone is insufficient for a ping reply.',
  IPv6: 'IPv6 addresses use 128 bits. This prototype models manual addresses and prefix matching. Neighbor Discovery is distinct from IPv4 ARP.',
};
function Handbook() {
  const [query, setQuery] = useState('');
  return (
    <>
      <p className="muted">Reference notes for exploration. No quizzes, no answer marking.</p>
      <input
        aria-label="Search handbook"
        placeholder="Search a term…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {Object.entries(glossary)
        .filter(([k, v]) => (k + v).toLowerCase().includes(query.toLowerCase()))
        .map(([term, text]) => (
          <article className="handbook-entry" key={term}>
            <h3>{term}</h3>
            <p>{text}</p>
          </article>
        ))}
      <div className="mini-diagram">
        <span>Sender</span> → <span>Switch</span> → <span>Receiver</span>
      </div>
      <p className="muted">
        NETVRSE introduces Cisco 1 and Cisco 2 topics. It does not replace full NetAcad instruction.
      </p>
    </>
  );
}
function Archive() {
  const s = useGame();
  const [selected, setSelected] = useState(s.scene);
  const scenes = story.scenes.filter(
    (x) => s.mode === 'professor' || s.seenScenes.includes(x.id) || x.id === s.scene,
  );
  return (
    <>
      <label>
        Scene
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          {scenes.map((x) => (
            <option key={x.id} value={x.id}>
              {x.title}
            </option>
          ))}
        </select>
      </label>
      <p className="muted">
        Verbatim screenplay, including stage directions. Source references are preserved.
      </p>
      {story.script
        .filter((r) => r.scene === selected)
        .map((r, i) => (
          <p className={`script-line ${r.kind === 'HEADING' ? 'script-heading' : ''}`} key={i}>
            <small>LINE {r.line}</small>
            {r.text}
          </p>
        ))}
    </>
  );
}
function ChapterSelect() {
  const s = useGame();
  return (
    <div className="chapter-list">
      {story.levels.map((l, i) => {
        const unlocked =
          s.mode === 'professor' || i === 0 || s.journey.storyDone.includes(story.levels[i - 1].id);
        return (
          <button
            disabled={!unlocked}
            key={l.id}
            onClick={() => {
              if (s.mode === 'student') s.offer(l.id);
              else s.start(s.mode, l.id);
            }}
          >
            <span>{l.id}</span>
            <div>
              <b>{titleCase(l.title)}</b>
              <small>
                {l.stage} · {unlocked ? 'Enter chapter' : 'Locked'}
              </small>
            </div>
            <em>
              {'★'.repeat(s.ratings[l.id] || 0)} {unlocked ? '→' : '◇'}
            </em>
          </button>
        );
      })}
    </div>
  );
}
function Professor() {
  const s = useGame();
  const [level, setLevel] = useState(s.level),
    [scene, setScene] = useState('');
  return (
    <>
      <div className="demo-banner">
        GUIDED DEMONSTRATION
        <br />
        <small>Demo snapshots never complete the student campaign.</small>
      </div>
      <label>
        Chapter
        <select
          aria-label="Chapter"
          value={level}
          onChange={(e) => {
            setLevel(e.target.value);
            setScene('');
          }}
        >
          {story.levels.map((l) => (
            <option key={l.id} value={l.id}>
              {l.id} · {titleCase(l.title)}
            </option>
          ))}
        </select>
      </label>
      <button className="primary" onClick={() => s.start('professor', level)}>
        Enter chapter →
      </button>
      <label>
        Authored scene
        <select value={scene} onChange={(e) => setScene(e.target.value)}>
          <option value="">Choose a scene</option>
          {story.scenes.map((sc) => (
            <option key={sc.id} value={sc.id}>
              {sc.title}
            </option>
          ))}
        </select>
      </label>
      <button
        disabled={!scene}
        onClick={() => {
          const sc = story.scenes.find((x) => x.id === scene)!;
          useTeachingDemo.getState().cancel();
          useGame.setState({ screen: 'menu' });
          s.start('professor', sc.chapter.startsWith('L') ? sc.chapter : 'L00');
          s.enterScene(scene);
        }}
      >
        Play scene
      </button>
      <div className="divider" />
      <h3>Professor master key</h3>
      <p>Open the complete, color-coded level script without having to play every chapter in order.</p>
      <button className="primary" onClick={() => s.open('guide')}>
        Open master level guide
      </button>
      <h3>Network demonstration</h3>
      <button disabled={level === 'L00'} onClick={() => previewTeaching(level)}>
        Preview guided teaching dialogue
      </button>
      <button disabled={level === 'L00'} onClick={() => previewTeaching(level, true)}>
        Preview hands-on practice dialogue
      </button>
      <p>
        Load a broken fixture, explore its symptoms, then repair it using the same device controls as the
        student.
      </p>
      <button
        onClick={() => {
          s.start('professor', level);
          s.open('work');
        }}
      >
        Load authored fault scenario
      </button>
      <button
        onClick={() => {
          s.start('professor', level);
          useGame.setState({
            network: makeScenario(level, true),
            teachingPreview: false,
            dialogue: false,
            notice: 'Guided configuration snapshot loaded. Run diagnostics to observe its actual behavior.',
          });
          s.open('map');
        }}
      >
        Load configured demo snapshot
      </button>
      <button onClick={() => s.setSettings({ controllers: !s.settings.controllers })}>
        Toggle controller overlay
      </button>
      <h3>Ending previews</h3>
      <p>These previews bypass campaign progression in Professor View.</p>
      <button
        onClick={() => {
          s.start('professor', 'L12');
          s.enterScene('END-S02');
        }}
      >
        Preview: Stay
      </button>
      <button
        onClick={() => {
          s.start('professor', 'L12');
          s.enterScene('END-S03');
        }}
      >
        Preview: Return home
      </button>
      <p className="muted">
        All chapters have practical scenario fixtures. Wireless authentication, EtherChannel and advanced
        guided topics use simplified educational models; this is not a complete Cisco or VR emulator.
      </p>
    </>
  );
}
function Settings() {
  const s = useGame();
  return (
    <>
      <label>
        Text size <b>{s.settings.text}px</b>
        <input
          type="range"
          min="14"
          max="24"
          value={s.settings.text}
          onChange={(e) => s.setSettings({ text: Number(e.target.value) })}
        />
      </label>
      <label>
        Look sensitivity
        <input
          type="range"
          min=".2"
          max="2"
          step=".1"
          value={s.settings.sensitivity}
          onChange={(e) => s.setSettings({ sensitivity: Number(e.target.value) })}
        />
      </label>
      <label>
        Movement speed
        <input
          type="range"
          min="1"
          max="8"
          value={s.settings.speed}
          onChange={(e) => s.setSettings({ speed: Number(e.target.value) })}
        />
      </label>
      {(
        [
          { key: 'motion', label: 'Idle motion and effects' },
          { key: 'contrast', label: 'High contrast panels' },
          { key: 'controllers', label: 'Simulated Quest 2 controllers' },
          { key: 'seated', label: 'Seated play' },
        ] as const
      ).map((x) => (
        <label className="toggle" key={x.key}>
          <input
            type="checkbox"
            checked={s.settings[x.key]}
            onChange={(e) => s.setSettings({ [x.key]: e.target.checked })}
          />
          {x.label}
        </label>
      ))}
      <p className="muted">
        Settings save automatically. Right-drag looks around without pointer lock. Click a floor marker to
        teleport. No headset is required.
      </p>
    </>
  );
}
function Results() {
  const s = useGame(),
    rows = checks(s.level, s.network, s.events, s.report),
    passed = rows.length > 0 && rows.every((c) => c.pass),
    result = score(passed, s.hints, s.invalid);
  if (s.scene === 'END-S01')
    return (
      <>
        <h2>Your role is yours to choose.</h2>
        <p>The Roleforge opens voluntarily. Choose where your next connection begins.</p>
        <button className="primary" onClick={() => s.enterScene('END-S02')}>
          Stay in NetVRse
        </button>
        <button onClick={() => s.enterScene('END-S03')}>Return home</button>
      </>
    );
  return <JourneyPanel />;
}

function Controllers() {
  const s = useGame();
  return (
    <div className="controllers">
      {['Left', 'Right'].map((side, i) => (
        <div key={side} className="controller">
          <svg viewBox="0 0 130 170" aria-label={`${side} simulated Quest controller`}>
            <ellipse cx="65" cy="45" rx="48" ry="35" fill="none" stroke="#d7decd" strokeWidth="9" />
            <path
              d="M33 44Q65 20 96 45L89 140Q65 168 43 140Z"
              fill="#e8e6d8"
              stroke="#71858a"
              strokeWidth="2"
            />
            <circle cx="60" cy="65" r="13" fill="#324e57" />
            <text x="65" y="140" textAnchor="middle" fill="#36535a" fontSize="10">
              {side.toUpperCase()}
            </text>
          </svg>
          <button
            className="ctl stick"
            title={i ? 'Snap turn' : 'Teleport to floor marker'}
            aria-label={`${side} thumbstick`}
            onClick={() => s.action(i ? 'turn' : 'teleport')}
          >
            ●
          </button>
          <button
            className="ctl one"
            title={i ? 'Next dialogue' : 'Tool Tablet'}
            aria-label={i ? 'A Next dialogue' : 'X Tool Tablet'}
            onClick={() =>
              s.action(
                i ? (s.scene === 'P2-S002' && !s.events.includes('stood') ? 'interact' : 'next') : 'tablet',
              )
            }
          >
            {i ? 'A' : 'X'}
          </button>
          <button
            className="ctl two"
            title={i ? 'Previous dialogue' : 'SIGNAL hint'}
            aria-label={i ? 'B Previous dialogue' : 'Y Hint'}
            onClick={() => s.action(i ? 'previous' : 'hint')}
          >
            {i ? 'B' : 'Y'}
          </button>
          <button
            className="ctl grip"
            title="Grab / release training cube"
            aria-label={`${side} grip`}
            onClick={() => s.action('grip')}
          >
            Grip
          </button>
          <button
            className="ctl trigger"
            title="Interact / select"
            aria-label={`${side} index trigger`}
            onClick={() => s.action('interact')}
          >
            Trigger
          </button>
        </div>
      ))}
    </div>
  );
}

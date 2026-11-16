import { useMemo, useState } from 'react';
import { story, useGame } from '../store';
import { makeScenario } from '../engine/scenarios';
import { checks } from '../engine/gameplay';
import { exactSolution, solutionGuide } from '../engine/solutionGuide';
import { teachingLines } from '../engine/teachingConversation';
import { curriculumProgression } from '../engine/curriculumProgression';
import { meanings } from '../engine/lessonMeaning';
import { ActionSteps, LearningText, ResultNotes } from './LearningText';

/**
 * A live professor/master-key document. It deliberately reads the same scenario,
 * teaching and validator definitions that run the game, so values cannot silently
 * drift from the playable lesson.
 */
export function MasterLevelGuide() {
  const s = useGame();
  const [level, setLevel] = useState(s.level || 'L00');
  const [section, setSection] = useState<'flow' | 'script' | 'answers'>('flow');
  const plan = useMemo(() => buildPlan(level), [level]);
  const levelInfo = story.levels.find((entry) => entry.id === level)!;

  const copyAnswers = async () => {
    try {
      await navigator.clipboard.writeText(plan.masterKey);
      useGame.setState({ notice: `${level} master key copied.` });
    } catch {
      useGame.setState({ notice: 'Copy was blocked by this browser. Select the Master Key text and copy it.' });
    }
  };

  return (
    <section className="master-guide" aria-label="Professor master level guide">
      <div className="master-guide-intro">
        <span>LIVE AUTHORING REFERENCE · PROFESSOR ONLY</span>
        <h3>Complete level script &amp; master key</h3>
        <p>
          Each tab is generated from the playable scenario. <b>Blue</b> explains the lesson, <b>amber</b>{' '}
          is the exact student action, <b>green</b> is the proof the simulator checks, and <b>violet</b> is the
          direct-answer master key.
        </p>
      </div>

      <div className="master-guide-tabs" role="tablist" aria-label="Choose a level">
        {story.levels.map((entry) => (
          <button
            type="button"
            role="tab"
            aria-selected={entry.id === level}
            key={entry.id}
            onClick={() => {
              setLevel(entry.id);
              setSection('flow');
            }}
          >
            {entry.id}
          </button>
        ))}
      </div>

      <section className="master-guide-title">
        <small>{levelInfo.stage}</small>
        <h2>
          {levelInfo.id} · {levelInfo.title}
        </h2>
        <p>
          <b>Student outcome:</b> {levelInfo.objective}
        </p>
        <p>
          <b>Real completion rule:</b> {levelInfo.contract}
        </p>
        <button
          type="button"
          onClick={() => {
            s.start('professor', level);
          }}
        >
          Open this level in Professor View →
        </button>
      </section>

      <div className="master-guide-subtabs" role="tablist" aria-label="Choose guide section">
        <button type="button" aria-selected={section === 'flow'} onClick={() => setSection('flow')}>
          1 · Flow &amp; logic
        </button>
        <button type="button" aria-selected={section === 'script'} onClick={() => setSection('script')}>
          2 · Guided script ({plan.script.length})
        </button>
        <button type="button" aria-selected={section === 'answers'} onClick={() => setSection('answers')}>
          3 · DIY master key
        </button>
      </div>

      {section === 'flow' && <FlowSection plan={plan} />}
      {section === 'script' && <ScriptSection plan={plan} />}
      {section === 'answers' && (
        <section className="master-key-card">
          <div className="master-key-heading">
            <div>
              <span>DIRECT ANSWER · PROFESSOR REFERENCE</span>
              <h3>Exact student solution and verification</h3>
            </div>
            <button type="button" onClick={copyAnswers}>
              Copy master key
            </button>
          </div>
          <p>
            This is the same scenario-specific answer used for the Direct Answer hint. It reveals values, but
            the student must still configure and verify the live network themselves.
          </p>
          <pre>{plan.masterKey}</pre>
        </section>
      )}
    </section>
  );
}

function FlowSection({ plan }: { plan: ReturnType<typeof buildPlan> }) {
  return (
    <>
      <section className="guide-flow-card">
        <span>SHORT BACKEND FLOW · ONE REAL PATH</span>
        <ol>
          <li>
            <b>Scenario fixture</b> loads the broken starting network for this level.
          </li>
          <li>
            <b>Guided script</b> shows a character explanation, then locks on one real student action.
          </li>
          <li>
            <b>Action validator</b> reads the live device, cable, window, console, or diagnostic state.
          </li>
          <li>
            <b>Teaching result</b> unlocks only after that validator passes; it never advances from reading.
          </li>
          <li>
            <b>DIY reset</b> reloads a fresh broken fixture and scores independent work separately.
          </li>
          <li>
            <b>Mission checks</b> validate live topology, configuration, packets/services, and required report.
          </li>
        </ol>
      </section>
      <section className="guide-curriculum-card">
        <span>DEMO → GUIDED PRACTICE → SCORED DIY</span>
        <h3>{plan.progression.demoFirst ? 'Yes — the demonstration runs first.' : 'Orientation is interaction-led.'}</h3>
        {plan.progression.demoFirst ? (
          <>
            <p>
              The player first watches a real, reversible Professor-style device demo. It then restores the broken
              fixture, requires the same guided actions, and only then unlocks a separate scored DIY attempt.
            </p>
            <p><b>Demo begins with:</b> {plan.progression.openingSteps.join(' → ')}</p>
            <p><b>First new-concept demonstration:</b> {plan.progression.firstNewStep}</p>
          </>
        ) : (
          <p>Orientation demonstrates movement, interaction, windows, cable handling and evidence checks before networking labs begin.</p>
        )}
        <GuideTopicList title="New concepts fully taught in this level" ids={plan.progression.introduced} empty="This level consolidates previously introduced skills." />
        <GuideTopicList title="Earlier skills used as concise prerequisite review" ids={plan.progression.prerequisiteReview} empty="No earlier technical skill is required for this demonstration." />
        <GuideTopicList title="Earlier demos intentionally not replayed in this level" ids={plan.progression.notRepeated} empty="Every earlier skill is needed somewhere in this level." />
        <div className="guide-packet-card">
          <b>{plan.progression.packetSimulator ? 'PACKET SIMULATOR · REQUIRED GUIDED OBSERVATION' : 'PACKET SIMULATOR · PREREQUISITE PREVIEW'}</b>
          <p><strong>Focus:</strong> {plan.progression.packetFocus}</p>
          <p>
            {plan.progression.packetSimulator
              ? 'The student opens Send PDU / Simulation, sends the authored source-to-destination ICMP request, steps through the request and reply, inspects a device hop, and explains what changes between application data, IP packet, Ethernet frame and (when present) VLAN tag. This is validated by the real PDU event timeline before the guided dialogue advances.'
              : 'The student is not asked to send a network PDU in Orientation. SIGNAL introduces the idea and the first actual packet journey begins in L01.'}
          </p>
        </div>
      </section>
      <section className="guide-checks-card">
        <span>FINAL LIVE VALIDATORS</span>
        <h3>What must pass before the level can finish</h3>
        <ul>
          {plan.checks.map((check) => (
            <li key={check}>✓ {check}</li>
          ))}
        </ul>
      </section>
      <section className="guide-configuration-card">
        <span>AUTHORED CONFIGURATION PATH</span>
        <h3>Every configuration action, in required order</h3>
        {plan.configuration.length ? (
          <ol>
            {plan.configuration.map((step) => (
              <li key={step.id}>
                <b>{step.device}</b>
                <ActionSteps text={step.action} />
                <p><strong>Why:</strong> {step.why}</p>
                <ResultNotes text={step.expected} />
              </li>
            ))}
          </ol>
        ) : (
          <p>Orientation is interaction-led. Its complete action key is on the DIY Master Key tab.</p>
        )}
      </section>
    </>
  );
}

function GuideTopicList({ title, ids, empty }: { title: string; ids: string[]; empty: string }) {
  return (
    <div className="guide-topic-list">
      <b>{title}</b>
      {ids.length ? (
        <ul>
          {ids.map((id) => (
            <li key={id}>{meanings[id]?.name || id}{meanings[id] ? ` · introduced in ${meanings[id].level}` : ''}</li>
          ))}
        </ul>
      ) : (
        <p>{empty}</p>
      )}
    </div>
  );
}

function ScriptSection({ plan }: { plan: ReturnType<typeof buildPlan> }) {
  if (!plan.script.length)
    return (
      <section className="guide-flow-card">
        <h3>Orientation guided sequence</h3>
        <p>
          Orientation uses its authored story conversation plus real onboarding interactions. The exact professor
          checklist is on the DIY Master Key tab.
        </p>
      </section>
    );
  return (
    <section className="guide-script-list">
      <p className="guide-script-note">
        Read each card top to bottom. The student cannot move to the next card until the green result becomes
        true in the live simulator.
      </p>
      {plan.script.map((line, index) => (
        <article className="guide-script-card" key={line.id}>
          <header>
            <span>STEP {index + 1} OF {plan.script.length}</span>
            <b>{line.speaker}</b>
            {line.target && <em>Target · {line.target}</em>}
          </header>
          <div className="guide-explanation">
            <span>CHARACTER / SIGNAL SAYS</span>
            <LearningText text={line.text} />
          </div>
          <div className="guide-action">
            <ActionSteps text={line.action} />
          </div>
          <ResultNotes text={line.result} />
        </article>
      ))}
    </section>
  );
}

function buildPlan(level: string) {
  const broken = makeScenario(level);
  return {
    script: level === 'L00' ? [] : teachingLines(level),
    configuration: level === 'L00' ? [] : solutionGuide(level),
    checks: checks(level, makeScenario(level, true), [], '').map((check) => check.label),
    masterKey: exactSolution(level, broken),
    progression: curriculumProgression(level),
  };
}

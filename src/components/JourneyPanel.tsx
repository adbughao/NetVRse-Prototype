import { useGame, story } from '../store';
import { score } from '../engine/network';
import { nextLevel } from '../engine/storyFlow';
import { activeNPCs } from '../engine/storyFlow';
export function JourneyPanel() {
  const s = useGame(),
    j = s.journey,
    level = story.levels.find((l) => l.id === (j.pending || s.level))!,
    result = score(s.resultShown, s.hints, s.invalid);
  if (j.phase === 'invitation')
    return (
      <>
        <h2>NEW TRAINING OPPORTUNITY</h2>
        <p>
          Requested by:{' '}
          {activeNPCs(story.scenes.find((x) => x.chapter === level.id)!.id, 'briefing').join(', ') ||
            'SIGNAL'}
        </p>
        <h3>
          {level.id} · {level.title}
        </h3>
        <p>{level.objective}</p>
        <button className="primary" onClick={s.enterTraining}>
          Teleport to Training Grounds
        </button>
        <button onClick={() => s.open(null)}>Not Yet</button>
        <p>Your invitation stays available in SIGNAL.</p>
      </>
    );
  if (j.phase === 'completion')
    return (
      <>
        <h2>
          {s.mode === 'professor'
            ? 'PROFESSOR DEMONSTRATION COMPLETE'
            : s.level === 'L00'
              ? 'WELL DONE! ORIENTATION COMPLETE'
              : 'MISSION COMPLETED!'}
        </h2>
        <h3>
          {s.level} · {level.title}
        </h3>
        <p>Network Requirements: VERIFIED</p>
        {s.mode === 'professor' ? (
          <>
            <p>All required tasks demonstrated successfully.</p>
            <p>Score: Demonstration Only</p>
            <p>Stars: Not Recorded</p>
          </>
        ) : s.level === 'L00' ? (
          <>
            <p>Score: Not Recorded</p>
            <p>Stars: Not Applicable</p>
          </>
        ) : (
          <>
            <p>Performance Score: {result.points}/100</p>
            <p>
              Star Rating: {'★'.repeat(result.stars)} ({result.stars})
            </p>
            <p>
              Mistakes: {s.invalid} · Hints Used: {s.hints.length}
            </p>
            <p>Best star rating: {s.ratings[s.level] || 0}</p>
          </>
        )}
        <button onClick={() => s.open('results')}>View Results</button>
        <button className="primary" onClick={s.returnToStory}>
          {s.level === 'L00' ? 'Continue to Concourse Plaza' : 'Return to Story'}
        </button>
        <button
          onClick={() => {
            s.offer(s.level);
            s.enterTraining();
          }}
        >
          Replay Level
        </button>
      </>
    );
  return (
    <>
      <p>Story location: {j.location}</p>
      <p>
        {j.phase === 'reveal'
          ? 'Finish the character conversation to unlock the next opportunity.'
          : j.phase === 'briefing'
            ? 'Speak with the character about the problem.'
            : j.phase === 'training'
              ? 'Complete the practical objectives in the Work Order Board.'
              : 'Continue the story.'}
      </p>
      {j.phase === 'training' && <button onClick={() => s.open('work')}>Open Work Order Board</button>}
    </>
  );
}

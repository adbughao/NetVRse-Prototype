import { useGame } from '../store';
import { earlierTopics, meanings } from '../engine/lessonMeaning';
import { teachingCompletionFlag } from '../engine/teachingConversation';
export function EarlierSkills() {
  const s = useGame(),
    ids = earlierTopics(s.level);
  if (!ids.length) return null;
  const completed = (id: string) =>
    meanings[id].level === 'L00'
      ? s.journey.storyDone.includes('L00')
      : s.flags.includes(teachingCompletionFlag(meanings[id].level));
  const missing = ids.filter((id) => !completed(id));
  return (
    <details className="earlier-skills">
      <summary>
        Review earlier skills ·{' '}
        {missing.length
          ? `${missing.length} topics from lessons not completed in this profile`
          : 'earlier lessons completed'}
      </summary>
      <p>
        Jumped to this chapter? Review these definitions before configuring. The current demonstration and
        guided actions explain the operations again.
      </p>
      {ids.map((id) => {
        const m = meanings[id];
        return (
          <details key={id}>
            <summary>
              {m.name} · introduced in {m.level} · {completed(id) ? 'lesson completed' : 'review recommended'}
            </summary>
            <p>
              <b>Definition:</b> {m.definition}
            </p>
            <p>
              <b>Meaning:</b> {m.meaning}
            </p>
            <p>
              <b>Why:</b> {m.why}
            </p>
          </details>
        );
      })}
    </details>
  );
}

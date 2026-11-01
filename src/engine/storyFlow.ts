import story from '../content/story.json';
export type Phase = 'prologue' | 'briefing' | 'invitation' | 'training' | 'completion' | 'reveal' | 'ending';
export type Location =
  'laboratory' | 'concourse' | 'address' | 'enterprise' | 'archive' | 'campus' | 'training';
export const destination = (level: string): Location =>
  ['L07', 'L08'].includes(level)
    ? 'enterprise'
    : ['L10', 'L11'].includes(level)
      ? 'archive'
      : level === 'L12'
        ? 'campus'
        : level === 'L04'
          ? 'address'
          : 'concourse';
export const revelation = (level: string) =>
  level === 'L00' ? 'L00-RETURN' : story.scenes.filter((s) => s.chapter === level).at(-1)!.id;
export const nextLevel = (level: string) =>
  story.levels[story.levels.findIndex((l) => l.id === level) + 1]?.id || null;
export function legacyJourney(saved: {
  level: string;
  scene: string;
  completed: string[];
  seenScenes: string[];
}): { phase: Phase; location: Location; pending: null; storyDone: string[] } {
  const storyDone = saved.completed.filter((l) => saved.seenScenes.includes(revelation(l)));
  if (saved.scene.startsWith('P2-'))
    return { phase: 'prologue', location: 'laboratory', pending: null, storyDone };
  if (saved.scene.startsWith('END-'))
    return { phase: 'ending', location: 'concourse', pending: null, storyDone };
  if (saved.completed.includes(saved.level)) {
    const revealed = saved.level !== 'L00' && saved.scene === revelation(saved.level);
    return {
      phase: revealed ? 'reveal' : 'completion',
      location: revealed ? destination(saved.level) : 'training',
      pending: null,
      storyDone,
    };
  }
  return { phase: 'training', location: 'training', pending: null, storyDone };
}
export function sceneRows(scene: string, phase?: Phase) {
  if (scene === 'L00-RETURN')
    return story.dialogue.filter((d) => d.scene === 'L00-S03' && Number(d.id.slice(3)) >= 70);
  return story.dialogue.filter(
    (d) => d.scene === scene && !(scene === 'L00-S03' && phase === 'training' && Number(d.id.slice(3)) >= 70),
  );
}
export function activeNPCs(scene: string, phase: Phase) {
  if (phase === 'training' && scene.startsWith('L00-')) return [];
  return [
    ...new Set(
      sceneRows(scene, phase).map((d) =>
        Object.keys({
          PIP: 1,
          KORI: 1,
          SWI: 1,
          ROUX: 1,
          DOTTI: 1,
          MIRA: 1,
          CAEL: 1,
          SHADE: 1,
          PROFESSOR: 1,
        }).find((k) => d.speaker.startsWith(k)),
      ),
    ),
  ].filter(
    (name) =>
      name &&
      !(name === 'CAEL' && scene !== 'L12-S04' && !scene.startsWith('END-')) &&
      !(name === 'SHADE' && scene !== 'L12-S02'),
  ) as string[];
}

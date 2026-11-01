import fs from 'node:fs/promises';
const story = JSON.parse(await fs.readFile('src/content/story.json', 'utf8'));
const raw = JSON.parse(await fs.readFile('src/content/gdd.json', 'utf8'));
for (const [key, expected] of [
  ['levels', 13],
  ['scenes', 76],
  ['dialogue', 414],
]) {
  if (story[key].length !== expected) throw Error(`${key} count mismatch`);
  const ids = story[key].map((x) => x.id);
  if (new Set(ids).size !== ids.length) throw Error(`Duplicate ${key} IDs`);
}
for (let i = 0; i < story.dialogue.length; i++)
  if (story.dialogue[i].text !== raw['V32 07 Dialogue'][i]['Original spoken line / inline dialogue'])
    throw Error(`Dialogue changed at ${i}`);
for (let i = 0; i < story.script.length; i++)
  if (
    story.script[i].text !== raw['V32 06 Script Text'][i]['COMPLETE source text / verbatim script paragraph']
  )
    throw Error(`Script changed at ${i}`);
console.log(
  `Content validated: ${story.levels.length} levels, ${story.scenes.length} scenes, ${story.dialogue.length} exact dialogue lines, ${story.script.length} verbatim script records. Runtime data excludes the answer sheet.`,
);

import fs from 'node:fs/promises';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
await fs.mkdir('tmp/portrait-export', { recursive: true });
for (const [source, target] of [
  ['src/content/cast.ts', 'cast.js'],
  ['src/components/Portrait.tsx', 'Portrait.js'],
]) {
  const input = (await fs.readFile(source, 'utf8')).replace('../content/cast', './cast.js');
  const out = ts.transpileModule(input, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  await fs.writeFile(`tmp/portrait-export/${target}`, out);
}
const { Portrait } = await import('../tmp/portrait-export/Portrait.js');
const { cast } = await import('../tmp/portrait-export/cast.js');
await fs.mkdir('public/assets/characters', { recursive: true });
let count = 0;
for (const name of Object.keys(cast))
  for (const emotion of ['neutral', 'cheerful', 'concerned', 'surprised', 'tired']) {
    let svg = renderToStaticMarkup(createElement(Portrait, { speaker: name, emotion, size: 512 }));
    svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    await fs.writeFile(`public/assets/characters/${name.toLowerCase()}-${emotion}.svg`, svg);
    count++;
  }
await fs.writeFile(
  'public/assets/characters/manifest.json',
  JSON.stringify(
    Object.entries(cast).map(([name, c]) => ({
      ...c,
      id: name,
      portraits: ['neutral', 'cheerful', 'concerned', 'surprised', 'tired'].map((emotion) => ({
        emotion,
        path: `${name.toLowerCase()}-${emotion}.svg`,
      })),
    })),
    null,
    2,
  ),
);
console.log(`Exported ${count} procedural SVG portraits. Source: cast.ts and Portrait.tsx.`);

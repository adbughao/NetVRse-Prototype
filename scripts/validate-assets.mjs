import fs from 'node:fs/promises';
for (const name of ['pip', 'kori', 'swi', 'roux', 'dotti', 'mira', 'cael', 'shade']) {
  const b = await fs.readFile(`public/assets/models/${name}.glb`);
  if (b.readUInt32LE(0) !== 0x46546c67 || b.readUInt32LE(4) !== 2 || b.readUInt32LE(8) !== b.length)
    throw Error(`Invalid GLB ${name}`);
  const size = b.readUInt32LE(12);
  const json = JSON.parse(b.subarray(20, 20 + size).toString('utf8'));
  if (!json.meshes.length || json.buffers.some((x) => x.uri)) throw Error(`Missing/remote geometry ${name}`);
}
const files = (await fs.readdir('public/assets/characters')).filter((f) => f.endsWith('.svg'));
if (files.length !== 55) throw Error('Portrait count mismatch');
for (const file of files) {
  const text = await fs.readFile(`public/assets/characters/${file}`, 'utf8');
  if (!text.includes('xmlns="http://www.w3.org/2000/svg"') || text.includes('<image'))
    throw Error(`Invalid/external SVG ${file}`);
}
console.log('Validated 8 embedded GLB models and 55 standalone SVG portraits.');

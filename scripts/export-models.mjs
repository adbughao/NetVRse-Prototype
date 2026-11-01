import * as T from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import fs from 'node:fs/promises';
import { cast } from '../tmp/portrait-export/cast.js';
// GLTFExporter uses browser FileReader for buffers; supply the same read contract in Node.
globalThis.FileReader = class {
  result = null;
  onloadend = null;
  onerror = null;
  readAsArrayBuffer(blob) {
    blob
      .arrayBuffer()
      .then((data) => {
        this.result = data;
        this.onloadend?.();
      })
      .catch((e) => this.onerror?.(e));
  }
  readAsDataURL(blob) {
    blob
      .arrayBuffer()
      .then((data) => {
        this.result = `data:${blob.type};base64,${Buffer.from(data).toString('base64')}`;
        this.onloadend?.();
      })
      .catch((e) => this.onerror?.(e));
  }
};
await fs.mkdir('public/assets/models', { recursive: true });
const mat = (color) => new T.MeshStandardMaterial({ color, roughness: 0.75, flatShading: true });
for (const name of ['PIP', 'KORI', 'SWI', 'ROUX', 'DOTTI', 'MIRA', 'CAEL', 'SHADE']) {
  const c = cast[name],
    g = new T.Group();
  g.name = c.asset;
  g.userData = { character: name, role: c.role, assetId: c.asset, generated: true, units: 'meters' };
  const mesh = (geometry, color, pos, label) => {
    const m = new T.Mesh(geometry, mat(color));
    m.position.set(...pos);
    m.name = label;
    g.add(m);
    return m;
  };
  const box = (pos, size, color, label) => mesh(new T.BoxGeometry(...size), color, pos, label);
  for (const [side, x] of [
    ['left', -0.16],
    ['right', 0.16],
  ]) {
    box([x, 0.35, 0], [0.24, 0.62, 0.26], '#283d46', `${side}-leg`);
    box([x, 0.09, 0.06], [0.27, 0.15, 0.4], '#1b3036', `${side}-boot`);
  }
  mesh(new T.CylinderGeometry(0.27, 0.34, 0.76, 6), c.color, [0, 0.98, 0], 'coat');
  for (const x of [-0.39, 0.39]) {
    const arm = box([x, 0.98, 0], [0.18, 0.65, 0.22], c.color, 'arm');
    arm.rotation.z = x < 0 ? -0.13 : 0.13;
    box([x * 1.1, 0.62, 0], [0.17, 0.17, 0.2], c.skin, 'hand');
  }
  mesh(new T.IcosahedronGeometry(0.34, 1), c.skin, [0, 1.58, 0], 'head');
  mesh(new T.SphereGeometry(0.31, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), c.hair, [0, 1.77, -0.04], 'hair');
  for (const x of [-0.11, 0.11]) box([x, 1.59, 0.29], [0.055, 0.065, 0.035], '#172f38', 'eye');
  box([0, 1.47, 0.29], [0.09, 0.018, 0.02], '#805b4e', 'mouth');
  box([0.15, 1.1, 0.28], [0.13, 0.12, 0.035], '#f2dec0', 'badge');
  if (name === 'PIP') {
    box([0, 1.74, 0.23], [0.57, 0.11, 0.1], '#c99c59', 'goggle-strap');
    for (const x of [-0.15, 0.15])
      mesh(
        new T.CylinderGeometry(0.11, 0.11, 0.06, 12),
        '#204d59',
        [x, 1.74, 0.3],
        'goggle-lens',
      ).rotation.x = Math.PI / 2;
    box([0.23, 0.83, 0.3], [0.3, 0.32, 0.12], '#8f5c36', 'courier-satchel');
  }
  if (name === 'KORI') box([0.34, 0.85, 0.22], [0.24, 0.3, 0.08], '#adc7df', 'packet-envelope');
  if (name === 'DOTTI') box([-0.35, 0.88, 0.2], [0.26, 0.36, 0.04], '#e9dbb7', 'address-register');
  if (name === 'MIRA') box([0.4, 0.88, 0.18], [0.22, 0.4, 0.12], '#ddd0a8', 'archive-book');
  if (name === 'ROUX') box([0.35, 0.86, 0.2], [0.3, 0.22, 0.03], '#d7c8a2', 'route-map');
  if (name === 'SHADE') {
    box([0, 1.6, 0.3], [0.49, 0.26, 0.06], '#242638', 'fragmented-mask');
    box([0, 1.61, 0.34], [0.35, 0.024, 0.02], '#c5baff', 'mask-slit');
  }
  const out = await new GLTFExporter().parseAsync(g, { binary: true });
  await fs.writeFile(`public/assets/models/${name.toLowerCase()}.glb`, Buffer.from(out));
}
console.log('Exported eight standalone procedural GLB characters.');

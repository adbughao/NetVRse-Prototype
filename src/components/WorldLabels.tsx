import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useGame, story } from '../store';
import { cast } from '../content/cast';
export interface WorldLabel {
  id: string;
  position: [number, number, number];
  kind: 'device' | 'npc';
  name: string;
  type?: string;
}
export function ProjectLabels({ labels }: { labels: WorldLabel[] }) {
  useFrame(({ camera, size }) => {
    for (const label of labels) {
      const element = document.getElementById(label.id);
      if (!element) continue;
      const point = new Vector3(...label.position),
        distance = camera.position.distanceTo(point);
      point.project(camera);
      element.style.display = point.z > 1 || point.z < -1 ? 'none' : 'block';
      element.style.transform = `translate(${(point.x * 0.5 + 0.5) * size.width}px,${(-point.y * 0.5 + 0.5) * size.height}px) translate(-50%,-100%) scale(${Math.max(0.55, Math.min(1, 8 / distance))})`;
    }
  });
  return null;
}
export function LabelOverlay({ labels }: { labels: WorldLabel[] }) {
  const s = useGame();
  return (
    <div className="world-labels">
      {labels.map((label) => (
        <div id={label.id} className="projected-label" key={label.id}>
          {label.kind === 'device' ? (
            <button
              className={`device-label ${s.selected === label.name ? 'selected' : ''}`}
              onClick={() => s.select(label.name)}
            >
              <span className="dot" />
              {label.name}
              <small>{label.type === 'pc' ? 'WORKSTATION' : label.type?.toUpperCase()}</small>
            </button>
          ) : (
            <button
              className="npc-label"
              style={{ '--npc': cast[label.name]?.color } as React.CSSProperties}
              onClick={() => {
                s.talk();
              }}
            >
              <small>{cast[label.name]?.role}</small>
              <strong>{cast[label.name]?.name}</strong>
              <span>Talk ↗</span>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

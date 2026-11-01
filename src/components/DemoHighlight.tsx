import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { portAnchor } from '../engine/layout';
export function DemoHighlight() {
  const g = useGame(),
    d = useDemo(),
    device = g.network.devices.find((x) => x.id === d.target?.device);
  if (g.mode !== 'professor' || !device || d.status === 'idle') return null;
  const port = device.ports.find((p) => p.id === d.target?.port);
  return port ? (
    <mesh position={portAnchor(device, port)}>
      <boxGeometry args={[0.22, 0.2, 0.14]} />
      <meshBasicMaterial color="#ffe38a" wireframe />
    </mesh>
  ) : (
    <mesh
      position={[device.position[0], Math.max(0.025, device.position[1] + 0.6), device.position[2]]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[1.03, 1.08, 48]} />
      <meshBasicMaterial color="#ffe38a" />
    </mesh>
  );
}

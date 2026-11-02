import { useDemo } from '../engine/demo';
import { useGame } from '../store';
import { portAnchor } from '../engine/layout';
import { teachingActive, currentTeaching } from '../engine/teachingConversation';
import { useTeachingDemo } from '../engine/teachingDemo';
export function DemoHighlight() {
  const g = useGame(),
    d = useDemo(),
    lesson = useTeachingDemo(),
    targetInfo = lesson.active ? lesson.steps[Math.max(0, lesson.index - 1)]?.target : d.target,
    device = g.network.devices.find((x) => x.id === targetInfo?.device);
  if (teachingActive(g) && !lesson.active) {
    const target = g.network.devices.find((x) => x.id === currentTeaching(g)?.target);
    return target ? (
      <mesh
        position={[target.position[0], Math.max(0.025, target.position[1] + 0.6), target.position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[1.03, 1.08, 48]} />
        <meshBasicMaterial color="#ffe38a" />
      </mesh>
    ) : null;
  }
  if (!device || (!lesson.active && (g.mode !== 'professor' || d.status === 'idle'))) return null;
  const port = device.ports.find((p) => p.id === targetInfo?.port);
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

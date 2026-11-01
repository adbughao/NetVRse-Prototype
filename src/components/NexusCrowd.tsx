import { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as T from 'three';
import { useGame } from '../store';
function Citizen({ index, frozen }: { index: number; frozen: boolean }) {
  const ref = useRef<T.Mesh>(null),
    phase = useRef((index * Math.PI) / 6);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 192;
    const c = canvas.getContext('2d')!;
    c.fillStyle = ['#326a85', '#855879', '#447c67', '#8c6844'][index % 4];
    c.beginPath();
    c.moveTo(21, 76);
    c.lineTo(74, 76);
    c.lineTo(82, 143);
    c.lineTo(14, 143);
    c.fill();
    c.fillStyle = '#b98062';
    c.beginPath();
    c.moveTo(23, 25);
    c.lineTo(47, 10);
    c.lineTo(72, 25);
    c.lineTo(68, 66);
    c.lineTo(48, 83);
    c.lineTo(27, 66);
    c.fill();
    c.fillStyle = '#273143';
    c.fillRect(23, 20, 49, 17);
    c.fillRect(30, 143, 14, 48);
    c.fillRect(53, 143, 14, 48);
    c.fillRect(34, 45, 5, 5);
    c.fillRect(58, 45, 5, 5);
    if (frozen) {
      c.beginPath();
      c.ellipse(48, 62, 5, 7, 0, 0, Math.PI * 2);
      c.fill();
    } else c.fillRect(43, 64, 10, 2);
    return new T.CanvasTexture(canvas);
  }, [index, frozen]);
  useEffect(() => () => texture.dispose(), [texture]);
  useFrame(({ camera }, dt) => {
    if (!ref.current) return;
    if (!frozen) phase.current += Math.min(dt, 0.05) * (0.06 + (index % 3) * 0.012);
    const r = 9.3 + (index % 3) * 0.65;
    ref.current.position.set(
      Math.sin(phase.current) * r,
      0.95 + (frozen ? 0 : Math.sin(phase.current * 24) * 0.035),
      Math.cos(phase.current) * r,
    );
    ref.current.quaternion.copy(camera.quaternion);
  });
  return (
    <mesh ref={ref}>
      <planeGeometry args={[0.95, 1.9]} />
      <meshBasicMaterial map={texture} transparent alphaTest={0.05} side={T.DoubleSide} />
    </mesh>
  );
}
export function NexusCrowd() {
  const s = useGame(),
    failed =
      (s.scene === 'P2-S005' && s.line >= 5) ||
      s.scene === 'P2-S006' ||
      s.events.includes('roleforge-failed');
  useEffect(() => {
    if (failed) s.event('roleforge-failed');
  }, [failed]);
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => (
        <Citizen key={i} index={i} frozen={failed} />
      ))}
    </>
  );
}

import { useMemo } from 'react';
import * as THREE from 'three';
export function WorldSign({
  title,
  subtitle = 'NETVRSE AUTHORITY',
  position = [0, 3, -7.4],
}: {
  title: string;
  subtitle?: string;
  position?: [number, number, number];
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 400;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#284e56';
    ctx.fillRect(0, 0, 1024, 400);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4bb89';
    ctx.font = '22px sans-serif';
    ctx.fillText(subtitle, 512, 85);
    ctx.font = '48px Georgia';
    const words = title.split(' ');
    if (title.length > 22) {
      const half = Math.ceil(words.length / 2);
      ctx.fillText(words.slice(0, half).join(' '), 512, 185);
      ctx.fillText(words.slice(half).join(' '), 512, 245);
    } else ctx.fillText(title, 512, 210);
    ctx.strokeStyle = '#b29b6c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(350, 295);
    ctx.lineTo(674, 295);
    ctx.stroke();
    ctx.font = '16px sans-serif';
    ctx.fillText('EVERY CONNECTION BEGINS SOMEWHERE', 512, 345);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  }, [title, subtitle]);
  return (
    <mesh position={position}>
      <planeGeometry args={[4.8, 1.9]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}
export function Classroom({ locked = false }: { locked?: boolean }) {
  return (
    <>
      <WorldSign
        title={locked ? 'LABORATORY CLOSED' : 'COMPUTER NETWORKS'}
        subtitle={locked ? 'AFTER HOURS • 19:00' : 'UNIVERSITY • INTRODUCTORY NETWORKING'}
      />
      {[-5, -1, 3, 7].map((x) =>
        [-2, 1, 4].map((z) => (
          <group key={`${x}/${z}`} position={[x, 0, z]}>
            <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
              <boxGeometry args={[2, 0.12, 0.9]} />
              <meshStandardMaterial color="#b59b74" />
            </mesh>
            {[-0.8, 0.8].map((a) => (
              <mesh key={a} position={[a, 0.4, 0]}>
                <boxGeometry args={[0.06, 0.8, 0.6]} />
                <meshStandardMaterial color="#3d5358" />
              </mesh>
            ))}
            <mesh position={[0, 0.55, 0.8]}>
              <boxGeometry args={[0.55, 0.1, 0.55]} />
              <meshStandardMaterial color="#47787d" />
            </mesh>
            <mesh position={[0, 0.88, 1.04]}>
              <boxGeometry args={[0.55, 0.7, 0.07]} />
              <meshStandardMaterial color="#47787d" />
            </mesh>
          </group>
        )),
      )}
      <mesh position={[10, 1.9, -7.3]}>
        <boxGeometry args={[1.4, 3.8, 0.12]} />
        <meshStandardMaterial color={locked ? '#6d5748' : '#6b8078'} />
      </mesh>
    </>
  );
}
export function Roleforge() {
  return (
    <group position={[0, 0, -2]}>
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <cylinderGeometry args={[2, 2.2, 0.3, 12]} />
        <meshStandardMaterial color="#244b53" />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.6, 64]} />
        <meshBasicMaterial color="#d9be86" />
      </mesh>
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[0.8, 1.3, 4, 32, 1, true]} />
        <meshBasicMaterial
          color="#89e0d0"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {[-2.1, 2.1].map((x) => (
        <group key={x}>
          <mesh position={[x, 2.2, 0]}>
            <boxGeometry args={[0.24, 4.4, 0.4]} />
            <meshStandardMaterial color="#c5ae7c" />
          </mesh>
          <mesh position={[x, 4.4, 0]}>
            <icosahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color="#85c5bd" emissive="#4f9b92" emissiveIntensity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

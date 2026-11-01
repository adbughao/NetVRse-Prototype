import { useFrame } from '@react-three/fiber';
import { useRef, useMemo, useEffect } from 'react';
import * as T from 'three';
import { WorldSign } from './StorySet';
import { NexusCrowd } from './NexusCrowd';
import type { Location } from '../engine/storyFlow';
export function StoryLocation({ location }: { location: Location }) {
  const data = useRef<T.Group>(null);
  const binary = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const x = c.getContext('2d')!;
    x.fillStyle = '#06192e';
    x.fillRect(0, 0, 256, 512);
    x.fillStyle = '#78d4f5';
    x.font = '18px monospace';
    for (let r = 0; r < 24; r++)
      x.fillText(
        Array.from({ length: 20 }, (_, i) => ((i * 7 + r * 3) % 5 < 2 ? '1' : '0')).join(' '),
        0,
        r * 23,
      );
    const t = new T.CanvasTexture(c);
    t.wrapT = T.RepeatWrapping;
    return t;
  }, []);
  useEffect(() => () => binary.dispose(), [binary]);
  useFrame((_, dt) => {
    if (data.current) data.current.rotation.y += dt * 0.06;
    binary.offset.y += dt * 0.025;
  });
  const name = {
    concourse: 'CONCOURSE PLAZA',
    address: 'ADDRESS DISTRICT',
    enterprise: 'ENTERPRISE DISTRICT',
    archive: 'BUILDING C ARCHIVE',
    campus: 'CENTRAL CAMPUS',
    laboratory: 'LABORATORY',
    training: 'TRAINING GROUNDS',
  }[location];
  return (
    <>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 11, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[36, 5]} />
          <meshBasicMaterial map={binary} transparent opacity={0.65} side={T.DoubleSide} />
        </mesh>
      ))}
      {location === 'address' &&
        [-5, 0, 5].map((x, i) => (
          <group key={x}>
            <WorldSign
              title={['HR · 45 HOSTS', 'SALES · 18 HOSTS', 'RECEPTION · 9 HOSTS'][i]}
              position={[x, 2, -4]}
            />
            <mesh position={[x, 0.65, -4]}>
              <boxGeometry args={[3, 1.3, 1.2]} />
              <meshStandardMaterial color="#799daa" />
            </mesh>
          </group>
        ))}
      {location === 'enterprise' &&
        [-6, 6].map((x) => (
          <group key={x}>
            {[-3, -6, -9].map((z) => (
              <group key={z}>
                <mesh position={[x, 1.5, z]}>
                  <boxGeometry args={[1.7, 3, 1]} />
                  <meshStandardMaterial color="#24465d" />
                </mesh>
                {[0, 1, 2, 3, 4].map((i) => (
                  <mesh key={i} position={[x, 0.5 + i * 0.48, z + 0.52]}>
                    <boxGeometry args={[1.4, 0.08, 0.02]} />
                    <meshBasicMaterial color="#7ad9e8" />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        ))}
      <color attach="background" args={['#091e34']} />
      <ambientLight intensity={1.4} />
      <pointLight position={[0, 6, 4]} color="#bae3ff" intensity={75} />
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[20, 0.3, 46]} />
        <meshStandardMaterial color="#42586b" />
      </mesh>
      {[-9, 9].map((x) => (
        <group key={x}>
          {[-16, -8, 0, 8, 16].map((z) => (
            <group key={z}>
              <mesh position={[x, 3, z]}>
                <boxGeometry args={[0.4, 6, 0.4]} />
                <meshStandardMaterial color="#9aafbd" />
              </mesh>
              <mesh position={[x, 2.7, z + 3]}>
                <boxGeometry args={[0.08, 4.5, 5.6]} />
                <meshBasicMaterial color="#254f72" transparent opacity={0.4} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[20, 0.2, 46]} />
        <meshStandardMaterial color="#526b80" />
      </mesh>
      {[-4, 0, 4].map((x) => (
        <mesh key={x} position={[x, 0.015, 0]}>
          <boxGeometry args={[0.04, 0.02, 40]} />
          <meshBasicMaterial color="#5ebee9" />
        </mesh>
      ))}
      <WorldSign title={name} subtitle="REGISTRY • CIVILIAN NETWORK" position={[0, 3, -7.5]} />
      <group ref={data}>
        {Array.from({ length: 90 }, (_, i) => (
          <mesh key={i} position={[(i % 2 ? 1 : -1) * (11 + (i % 4)), 1 + (i % 8), -24 + i * 0.55]}>
            <boxGeometry args={[0.07, 0.07, 0.25]} />
            <meshBasicMaterial color={i % 3 ? '#7dd9fb' : '#b6a1ff'} />
          </mesh>
        ))}
      </group>
      {location === 'archive'
        ? [-6, -3, 3, 6].map((x) => (
            <group key={x}>
              {[0, 1, 2, 3].map((i) => (
                <mesh key={i} position={[x, 0.6 + i * 0.65, -4]}>
                  <boxGeometry args={[1.5, 0.45, 0.8]} />
                  <meshStandardMaterial color="#7393a4" />
                </mesh>
              ))}
            </group>
          ))
        : location === 'campus'
          ? [-6, 0, 6].map((x, i) => (
              <mesh key={x} position={[x, 2, -14]}>
                <boxGeometry args={[4, 4, 5]} />
                <meshStandardMaterial color={['#638897', '#7b899e', '#596e98'][i]} />
              </mesh>
            ))
          : null}
      {location === 'concourse' && (
        <WorldSign title="ROLEFORGE" subtitle="REGISTRY ASSIGNMENT HALL" position={[0, 4.5, -16.8]} />
      )}
      {location === 'concourse' && (
        <mesh position={[0, 1.8, -17]}>
          <boxGeometry args={[3, 3.6, 0.2]} />
          <meshStandardMaterial color="#456c84" />
        </mesh>
      )}
      {['concourse', 'address', 'enterprise'].includes(location) && <NexusCrowd />}
    </>
  );
}

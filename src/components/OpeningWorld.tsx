import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as T from 'three';
import { useGame, story } from '../store';
import { useOpening } from '../opening';
export function Laboratory() {
  const { camera } = useThree();
  const s = useGame(),
    night = s.scene === 'P2-S002',
    changing = s.events.includes('door-tried');
  const pupil = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const x = c.getContext('2d')!;
    x.fillStyle = '#283d58';
    x.fillRect(32, 100, 64, 100);
    x.fillStyle = '#c59678';
    x.beginPath();
    x.moveTo(30, 40);
    x.lineTo(60, 15);
    x.lineTo(95, 40);
    x.lineTo(90, 95);
    x.lineTo(60, 115);
    x.lineTo(30, 90);
    x.fill();
    x.fillStyle = '#252d39';
    x.fillRect(30, 27, 65, 25);
    x.fillStyle = '#152837';
    x.fillRect(30, 190, 25, 66);
    x.fillRect(72, 190, 25, 66);
    return new T.CanvasTexture(c);
  }, []);
  return (
    <>
      <color attach="background" args={[night ? '#030916' : '#b4c2cd']} />
      <ambientLight intensity={night ? 0.16 : 1.1} />
      <pointLight position={[0, 4, 0]} intensity={night ? 3 : 35} color={night ? '#517ab6' : '#e4f2ff'} />
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[24, 0.2, 24]} />
        <meshStandardMaterial color="#68727e" />
      </mesh>
      {[-12, 12].map((x) => (
        <mesh key={x} position={[x, 3, 0]}>
          <boxGeometry args={[0.2, 6, 24]} />
          <meshStandardMaterial color="#84929f" />
        </mesh>
      ))}
      <mesh position={[0, 3, -8]}>
        <boxGeometry args={[24, 6, 0.2]} />
        <meshStandardMaterial color="#778794" />
      </mesh>
      <mesh position={[0, 6, 0]}>
        <boxGeometry args={[24, 0.2, 24]} />
        <meshStandardMaterial color="#a2abb5" />
      </mesh>
      {[-1.5, 3.5].map((z, row) => (
        <group key={z}>
          <mesh position={[0, 0.78, z]}>
            <boxGeometry args={[17, 0.12, 1.4]} />
            <meshStandardMaterial color="#aab7c0" />
          </mesh>
          {[-7, -3.5, 0, 3.5, 7].map((x, i) => (
            <group key={x} position={[x, 0, z]}>
              <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[0.12, 0.8, 1]} />
                <meshStandardMaterial color="#34424e" />
              </mesh>
              <mesh
                position={[0, 1.35, -0.22]}
                onClick={() => {
                  useOpening.setState({ target: 'monitor' });
                }}
              >
                <boxGeometry args={[1.3, 0.85, 0.12]} />
                <meshStandardMaterial color="#17222c" />
              </mesh>
              <mesh position={[0, 1.35, -0.145]}>
                <planeGeometry args={[1.17, 0.71]} />
                <meshBasicMaterial
                  color={
                    changing
                      ? ['#2dbbff', '#ed8be8', '#ffb46b', '#73dfc3', '#9c90ff'][(i + row) % 5]
                      : night
                        ? '#163c62'
                        : '#79a6bc'
                  }
                />
              </mesh>
              <mesh position={[0, 0.98, -0.22]}>
                <boxGeometry args={[0.12, 0.3, 0.15]} />
                <meshStandardMaterial color="#253443" />
              </mesh>
              <mesh position={[0, 0.87, 0.36]}>
                <boxGeometry args={[0.9, 0.04, 0.25]} />
                <meshStandardMaterial color="#304452" />
              </mesh>
              <mesh position={[0, 0.48, 1]}>
                <boxGeometry args={[0.7, 0.12, 0.7]} />
                <meshStandardMaterial color="#27455c" />
              </mesh>
              <mesh position={[0, 0.95, 1.35]}>
                <boxGeometry args={[0.7, 0.9, 0.1]} />
                <meshStandardMaterial color="#27455c" />
              </mesh>
              {!night && !(row === 1 && i === 2) && (
                <mesh position={[0, 1, 1.1]}>
                  <planeGeometry args={[0.8, 1.6]} />
                  <meshBasicMaterial map={pupil} transparent side={T.DoubleSide} />
                </mesh>
              )}
            </group>
          ))}
        </group>
      ))}
      <mesh
        position={[8, 1.5, -7.8]}
        onClick={() => {
          useOpening.setState({ target: 'door' });
        }}
      >
        <boxGeometry args={[1.8, 3, 0.15]} />
        <meshStandardMaterial color={night ? '#26313d' : '#496278'} />
      </mesh>
      <mesh position={[8.6, 1.3, -7.65]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#b9d9e7" />
      </mesh>
    </>
  );
}
export function TransferTunnel() {
  return (
    <>
      <color attach="background" args={['#030511']} />
      <ambientLight intensity={0.5} />
      <mesh>
        <boxGeometry args={[28, 22, 70]} />
        <meshBasicMaterial color="#060c1c" side={T.BackSide} />
      </mesh>
      {Array.from({ length: 60 }, (_, i) => (
        <mesh
          key={i}
          position={[Math.sin(i * 17) * 10, Math.cos(i * 11) * 8, -28 + (i % 12) * 4]}
          rotation={[i, 0.3 * i, i * 0.2]}
        >
          <boxGeometry args={[0.2 + (i % 3) * 0.2, 0.3, 0.3]} />
          <meshBasicMaterial color={['#42bfff', '#ad7bff', '#4ee4d6', '#fbb8e0'][i % 4]} />
        </mesh>
      ))}
    </>
  );
}
export function Nexus() {
  return (
    <>
      <color attach="background" args={['#a4bbca']} />
      <ambientLight intensity={1.4} />
      <pointLight position={[0, 7, 0]} intensity={65} color="#b9e5ff" />
      <mesh>
        <sphereGeometry args={[14, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#abb7c3" side={T.BackSide} roughness={1} wireframe={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#d3dce4" />
      </mesh>
      {[4, 8, 12].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[r, r + 0.06, 64]} />
          <meshBasicMaterial color="#80caff" />
        </mesh>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[Math.sin((i * Math.PI) / 6) * 12, 3, Math.cos((i * Math.PI) / 6) * 12]}>
          <boxGeometry args={[0.2, 6, 0.2]} />
          <meshStandardMaterial color="#7e9db4" />
        </mesh>
      ))}
    </>
  );
}
export function OpeningActors() {
  const s = useGame();
  const orb = useRef<T.Mesh>(null);
  useFrame(({ camera, clock }) => {
    if (orb.current) {
      const offset = new T.Vector3(0.7, 0.1, -1.6).applyQuaternion(camera.quaternion);
      orb.current.position.copy(camera.position).add(offset);
      orb.current.position.y += Math.sin(clock.elapsedTime * 2) * 0.035;
    }
  });
  const active = s.scene === 'P2-S006' || !s.scene.startsWith('P2-');
  return (
    <>
      {active && (
        <mesh
          ref={orb}
          onClick={() => {
            s.restore();
            if (!s.dialogue) s.open('signal');
          }}
        >
          <icosahedronGeometry args={[0.13, 2]} />
          <meshBasicMaterial color="#62ceff" />
          <pointLight color="#67caff" intensity={1} />
        </mesh>
      )}
      {s.scene === 'P2-S005' && (
        <mesh
          position={[0, 0.05, -2]}
          rotation={[-Math.PI / 2, 0, 0]}
          onClick={() => {
            if (s.line >= 4) {
              s.event('platform');
              s.next();
            } else useGame.setState({ notice: 'Wait for Pip to finish his assignment first.' });
          }}
        >
          <circleGeometry args={[1.8, 32]} />
          <meshBasicMaterial color="#8cd3ff" transparent opacity={0.35} />
        </mesh>
      )}
    </>
  );
}

import { StoryLocation } from './StoryLocation';
import { DemoHighlight } from './DemoHighlight';
import { PduAnimation } from './PduAnimation';
import { registerView } from '../controls/viewpoint';
import { activeNPCs } from '../engine/storyFlow';
import { Racks } from './Rack';
import { NexusCrowd } from './NexusCrowd';
import { portAnchor } from '../engine/layout';
import { Laboratory, TransferTunnel, Nexus, OpeningActors } from './OpeningWorld';
import { useOpening } from '../opening';
import { ProjectLabels, LabelOverlay, type WorldLabel } from './WorldLabels';
import { Classroom, Roleforge, WorldSign } from './StorySet';
import { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useGame, story } from '../store';
import { cast } from '../content/cast';
import { linkUp, type Device, type Port } from '../engine/network';
const brass = '#c99c59',
  ink = '#163b42';
function Box({
  position = [0, 0, 0],
  size = [1, 1, 1],
  color = '#ddd',
  ...props
}: {
  position?: [number, number, number];
  size?: [number, number, number];
  color?: string;
  [key: string]: any;
}) {
  return (
    <mesh position={position} castShadow receiveShadow {...props}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
  );
}
export function Character({
  name,
  position = [0, 0, 0],
  scale = 1,
}: {
  name: string;
  position?: [number, number, number];
  scale?: number;
}) {
  const c = cast[name] || cast.PIP,
    ref = useRef<THREE.Group>(null);
  const motion = useGame((s) => s.settings.motion),
    scene = useGame((s) => s.scene);
  useFrame(({ clock }, dt) => {
    const g = useGame.getState();
    if (ref.current && name === 'PIP' && g.scene.startsWith('P2-')) {
      const ceremony = g.scene === 'P2-S005';
      const follow = g.scene === 'P2-S004' && g.line >= 9;
      const target = new THREE.Vector3(
        ceremony ? (g.line < 5 ? 0 : 3) : follow ? -1 : position[0],
        position[1],
        ceremony ? -2 : follow ? -1 : position[2],
      );
      ref.current.position.lerp(target, Math.min(1, dt * 1.5));
    }
    if (ref.current && motion)
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.4 + position[0]) * 0.025;
  });
  const talk = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const s = useGame.getState();
    s.talk();
  };
  return (
    <group position={position} scale={scale} ref={ref} onClick={talk}>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.48, 0.51, 40]} />
        <meshBasicMaterial color={c.color} />
      </mesh>
      <Box position={[-0.16, 0.35, 0]} size={[0.24, 0.62, 0.26]} color="#283d46" />
      <Box position={[0.16, 0.35, 0]} size={[0.24, 0.62, 0.26]} color="#283d46" />
      <Box position={[-0.16, 0.09, 0.06]} size={[0.27, 0.15, 0.4]} color="#1b3036" />
      <Box position={[0.16, 0.09, 0.06]} size={[0.27, 0.15, 0.4]} color="#1b3036" />
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.34, 0.76, 6]} />
        <meshStandardMaterial color={c.color} flatShading />
      </mesh>
      <Box position={[-0.39, 0.98, 0]} size={[0.18, 0.65, 0.22]} color={c.color} rotation={[0, 0, -0.13]} />
      <Box position={[0.39, 0.98, 0]} size={[0.18, 0.65, 0.22]} color={c.color} rotation={[0, 0, 0.13]} />
      <Box position={[-0.43, 0.62, 0]} size={[0.17, 0.17, 0.2]} color={c.skin} />
      <Box position={[0.43, 0.62, 0]} size={[0.17, 0.17, 0.2]} color={c.skin} />
      <mesh position={[0, 1.58, 0]} castShadow>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshStandardMaterial color={c.skin} flatShading />
      </mesh>
      <mesh position={[0, 1.77, -0.04]}>
        <sphereGeometry args={[0.31, 8, 4, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={c.hair} flatShading />
      </mesh>
      <Box position={[-0.11, 1.59, 0.29]} size={[0.055, 0.065, 0.035]} color="#172f38" />
      <Box position={[0.11, 1.59, 0.29]} size={[0.055, 0.065, 0.035]} color="#172f38" />
      <Box position={[0, 1.47, 0.29]} size={[0.09, 0.018, 0.02]} color="#805b4e" />
      {name === 'PIP' && (
        <>
          <Box position={[0, 1.74, 0.23]} size={[0.57, 0.11, 0.1]} color={brass} />
          {[-0.15, 0.15].map((x) => (
            <mesh key={x} position={[x, 1.74, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.11, 0.11, 0.06, 12]} />
              <meshStandardMaterial color="#204d59" metalness={0.6} roughness={0.2} />
            </mesh>
          ))}
          <Box position={[0.23, 0.83, 0.3]} size={[0.3, 0.32, 0.12]} color="#8f5c36" />
        </>
      )}
      {name === 'MIRA' && <Box position={[0.4, 0.88, 0.18]} size={[0.22, 0.4, 0.12]} color="#ddd0a8" />}
      {name === 'DOTTI' && <Box position={[-0.35, 0.88, 0.2]} size={[0.26, 0.36, 0.04]} color="#e9dbb7" />}
      {name === 'ROUX' && <Box position={[0.35, 0.86, 0.2]} size={[0.3, 0.22, 0.03]} color="#d7c8a2" />}
      {name === 'SHADE' && (
        <>
          <Box position={[0, 1.6, 0.3]} size={[0.49, 0.26, 0.06]} color="#242638" />
          <Box position={[0, 1.61, 0.34]} size={[0.35, 0.024, 0.02]} color="#c5baff" />
        </>
      )}
      <Box position={[0.15, 1.1, 0.28]} size={[0.13, 0.12, 0.035]} color="#f2dec0" />
    </group>
  );
}
export function portPosition(d: Device, p: Port): [number, number, number] {
  return portAnchor(d, p);
}
function Hardware({ d }: { d: Device }) {
  const network = useGame((s) => s.network),
    selected = useGame((s) => s.selected),
    held = useGame((s) => s.held);
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    useGame.getState().select(d.id);
  };
  const pc = d.kind === 'pc',
    server = d.kind === 'server';
  return (
    <group position={d.position}>
      {!d.rackId && (
        <>
          <Box position={[0, 0.56, 0]} size={[2, 0.1, 1.4]} color="#baac8d" />
          {[-0.8, 0.8].map((x) => (
            <Box key={x} position={[x, 0.27, 0]} size={[0.09, 0.52, 1.1]} color={ink} />
          ))}
        </>
      )}
      <group onClick={click}>
        {!d.rackId && !pc && !server && (
          <Box position={[0, 0.81, 0]} size={[1.1, 0.4, 0.7]} color="#a8b6a4" />
        )}
        {pc ? (
          <>
            <Box position={[-0.1, 1.25, -0.2]} size={[1, 0.7, 0.09]} color={ink} />
            <Box position={[-0.1, 1.26, -0.14]} size={[0.88, 0.56, 0.015]} color="#235964" />
            <Box position={[-0.1, 1.26, -0.12]} size={[0.63, 0.025, 0.015]} color="#a4dbc6" />
            <Box position={[-0.1, 0.86, -0.2]} size={[0.1, 0.2, 0.1]} color={ink} />
            <Box position={[-0.1, 0.74, -0.1]} size={[0.5, 0.05, 0.34]} color={ink} />
            <Box position={[-0.2, 0.66, 0.35]} size={[0.7, 0.045, 0.23]} color="#e2d8bb" />
            <Box position={[0.72, 0.95, -0.15]} size={[0.3, 0.65, 0.6]} color="#e0d9c4" />
          </>
        ) : server ? (
          <>
            <Box position={[0, 1.3, 0]} size={[0.85, 1.3, 0.7]} color={ink} />
            {[0, 1, 2, 3, 4].map((i) => (
              <group key={i}>
                <Box position={[0, 0.85 + i * 0.21, 0.36]} size={[0.72, 0.16, 0.04]} color="#315760" />
                <Box position={[0.25, 0.85 + i * 0.21, 0.39]} size={[0.04, 0.04, 0.01]} color="#7ed2b4" />
              </group>
            ))}
          </>
        ) : (
          <>
            <Box
              position={[0, 1.13, 0]}
              size={[1.5, 0.3, 0.95]}
              color={d.kind === 'router' ? '#e6ddc6' : '#315963'}
            />
            <Box
              position={[0, 1.29, 0]}
              size={[1.15, 0.02, 0.5]}
              color={d.kind === 'router' ? '#b9b49c' : '#24444e'}
            />
            {d.kind === 'ap' &&
              [-0.5, 0.5].map((x) => (
                <Box key={x} position={[x, 1.65, -0.2]} size={[0.04, 0.8, 0.04]} color={ink} />
              ))}
          </>
        )}
      </group>
      {d.ports
        .filter((p) => !p.parent)
        .map((p) => {
          const wp = portPosition(d, p),
            connected = network.cables.some(
              (c) => linkUp(network, c) && [c.a, c.b].some((e) => e?.device === d.id && e.port === p.id),
            );
          return (
            <group
              onPointerUp={(e) => {
                if (e.nativeEvent.button === 0 && useGame.getState().held) {
                  e.stopPropagation();
                  useGame.getState().snap({ device: d.id, port: p.id });
                }
              }}
              key={p.id}
              position={[wp[0] - d.position[0], wp[1] - d.position[1], wp[2] - d.position[2]]}
              onClick={(e) => {
                e.stopPropagation();
                if (!useGame.getState().held) {
                  useGame.getState().select(d.id);
                  useGame.getState().event('port');
                }
              }}
            >
              <Box size={[0.14, 0.13, 0.07]} color={held ? '#f8c77a' : '#081f28'} />
              <Box
                position={[0.04, 0.08, 0]}
                size={[0.027, 0.027, 0.03]}
                color={connected ? '#8ef0b9' : '#c37048'}
              />
            </group>
          );
        })}
    </group>
  );
}
function Cables() {
  const n = useGame((s) => s.network),
    held = useGame((s) => s.held);
  return (
    <>
      {n.cables.map((c) => {
        const point = (end: typeof c.a, fallback: [number, number, number]): [number, number, number] => {
          if (!end) return fallback;
          const d = n.devices.find((d) => d.id === end.device),
            p = d?.ports.find((p) => p.id === end.port);
          return d && p ? portPosition(d, p) : fallback;
        };
        const a = point(c.a, [-1, 0.75, 3]),
          b = point(c.b, [1, 0.75, 3]);
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(...a),
          new THREE.Vector3(a[0], 0.18, a[2] + 0.7),
          new THREE.Vector3(b[0], 0.18, b[2] + 0.7),
          new THREE.Vector3(...b),
        ]);
        return (
          <group key={c.id}>
            <Line
              points={curve.getPoints(30)}
              color={linkUp(n, c) ? '#df9850' : '#9b8673'}
              lineWidth={3}
              onClick={(e) => {
                e.stopPropagation();
                useGame.getState().open('links');
              }}
            />
            {(['a', 'b'] as const).map((side, i) => (
              <Box
                key={side}
                position={i ? b : a}
                size={[0.13, 0.1, 0.22]}
                color={held?.cable === c.id ? '#a9f4d8' : '#d4c9ab'}
                onPointerDown={(e: ThreeEvent<PointerEvent>) => {
                  e.stopPropagation();
                  useGame.getState().detach(c.id, side);
                }}
              />
            ))}
          </group>
        );
      })}
    </>
  );
}
function CameraRig({ menu }: { menu: boolean }) {
  const { camera, gl } = useThree();
  useEffect(() => {
    registerView(camera);
  }, [camera]);
  const scene = useGame((s) => s.scene);
  const location = useGame((s) => s.journey.location),
    phase = useGame((s) => s.journey.phase);
  const state = useGame((s) => s.cameraAction),
    settings = useGame((s) => s.settings);
  const keys = useRef(new Set<string>()),
    drag = useRef(false);
  useEffect(() => {
    camera.position.set(menu ? 10 : 0, menu ? 7 : 2, menu ? 14 : 8);
    camera.lookAt(0, 1, -1);
  }, [camera, menu]);
  useEffect(() => {
    if (menu || scene.startsWith('P2-')) return;
    camera.position.set(location === 'training' ? 0 : -4, 1.7, location === 'training' ? 8 : 5.3);
    camera.lookAt(location === 'training' ? 0 : -4, 1.4, location === 'training' ? -1 : 2.5);
  }, [location, menu, camera]);
  useEffect(() => {
    if (menu) return;
    if (scene === 'P2-S001' || scene === 'P2-S002') {
      camera.position.set(0, 1.22, 4.5);
      camera.lookAt(0, 1.5, -6);
    } else if (scene.startsWith('P2-')) {
      camera.position.set(0, 1.7, 7);
      camera.lookAt(-2, 1.4, -2);
    }
  }, [scene, menu, camera]);
  useEffect(() => {
    if (state.kind === 'stand') camera.position.y = 1.7;
    if (state.kind === 'teleport') camera.position.set(0, 1.8, 3.9);
    if (state.kind === 'recenter') {
      camera.position.set(0, 2, 8);
      camera.lookAt(0, 1, -1);
    }
    if (state.kind === 'turn') camera.rotateY(-Math.PI / 6);
  }, [state, camera]);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).matches('input,textarea,select')) return;
      keys.current.add(e.code);
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.code);
    const blur = () => {
      keys.current.clear();
      drag.current = false;
    };
    const pd = (e: PointerEvent) => {
      if (e.button === 2) drag.current = true;
    };
    const pu = () => (drag.current = false);
    const pm = (e: PointerEvent) => {
      if (!drag.current || menu) return;
      const eu = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
      eu.y -= e.movementX * 0.003 * settings.sensitivity;
      eu.x = THREE.MathUtils.clamp(eu.x - e.movementY * 0.003 * settings.sensitivity, -1.3, 1.3);
      camera.quaternion.setFromEuler(eu);
    };
    const wheel = (e: WheelEvent) => {
      (camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.clamp(
        (camera as THREE.PerspectiveCamera).fov + e.deltaY * 0.025,
        35,
        80,
      );
      camera.updateProjectionMatrix();
    };
    const ctx = (e: Event) => e.preventDefault();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    gl.domElement.addEventListener('pointerdown', pd);
    window.addEventListener('pointerup', pu);
    window.addEventListener('pointermove', pm);
    gl.domElement.addEventListener('wheel', wheel);
    gl.domElement.addEventListener('contextmenu', ctx);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
      gl.domElement.removeEventListener('pointerdown', pd);
      window.removeEventListener('pointerup', pu);
      window.removeEventListener('pointermove', pm);
      gl.domElement.removeEventListener('wheel', wheel);
      gl.domElement.removeEventListener('contextmenu', ctx);
    };
  }, [camera, gl, menu, settings.sensitivity]);
  useFrame((_, dt) => {
    if (
      menu ||
      useOpening.getState().busy ||
      scene === 'P2-S001' ||
      (scene === 'P2-S002' && !useGame.getState().events.includes('stood'))
    )
      return;
    if (scene === 'P2-S002' && camera.position.distanceTo(new THREE.Vector3(8, 1.7, -7.8)) < 3)
      useGame.getState().event('door-near');
    if (scene === 'P2-S004' && camera.position.distanceTo(new THREE.Vector3(0, 1.7, -2)) < 3)
      useGame.getState().event('follow-pip');
    if (
      scene === 'P2-S005' &&
      useGame.getState().line >= 4 &&
      camera.position.distanceTo(new THREE.Vector3(0, 1.7, -2)) < 1.8
    )
      useGame.getState().event('platform');
    if (scene === 'P2-S002') {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      const points = [
        { target: 'door' as const, p: new THREE.Vector3(8, 1.5, -7.8) },
        ...[-1.5, 3.5].flatMap((z) =>
          [-7, -3.5, 0, 3.5, 7].map((x) => ({
            target: 'monitor' as const,
            p: new THREE.Vector3(x, 1.35, z - 0.2),
          })),
        ),
      ];
      const aimed =
        points.find(
          ({ p }) =>
            p.distanceTo(camera.position) < 3.2 && p.clone().sub(camera.position).normalize().dot(dir) > 0.88,
        )?.target || '';
      if (useOpening.getState().target !== aimed) useOpening.setState({ target: aimed });
    }
    const k = keys.current,
      f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0),
      r = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    if (!f && !r) return;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0));
    camera.position
      .addScaledVector(forward, f * Math.min(dt, 0.05) * settings.speed)
      .addScaledVector(right, r * Math.min(dt, 0.05) * settings.speed);
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -11, 11);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -6, 11);
    useGame.getState().event('move');
  });
  return null;
}
function Environment({ chapter }: { chapter: string }) {
  const dark = chapter === 'L12',
    pro = chapter.startsWith('P2'),
    cube = useGame((s) => s.cube);
  const floor = dark ? '#5c696a' : '#d4cbb4';
  return (
    <>
      <color attach="background" args={[dark ? '#16313c' : '#c0d3cf']} />
      <fog attach="fog" args={[dark ? '#16313c' : '#c0d3cf', 25, 65]} />
      <ambientLight intensity={1.1} />
      <hemisphereLight args={['#e7f1e1', '#526466', 1.8]} />
      <directionalLight
        position={[4, 12, 5]}
        intensity={3}
        color="#fff0c9"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-17}
        shadow-camera-right={17}
        shadow-camera-top={17}
        shadow-camera-bottom={-17}
      />
      <Box position={[0, -0.2, 0]} size={[26, 0.4, 26]} color={floor} />
      {Array.from({ length: 13 }, (_, i) => (
        <group key={i}>
          <Box position={[-12 + i * 2, 0.006, 0]} size={[0.015, 0.012, 26]} color="#a9aa98" />
          <Box position={[0, 0.006, -12 + i * 2]} size={[26, 0.012, 0.015]} color="#a9aa98" />
        </group>
      ))}
      <Box position={[0, 0.012, 0]} size={[3, 0.015, 20]} color="#b0bdab" />
      <Box position={[0, 3.2, -8]} size={[25, 6.4, 0.35]} color="#e0dac5" />
      <Box position={[0, 2.2, -7.78]} size={[6, 3.9, 0.18]} color={ink} />
      <Box position={[0, 2.2, -7.65]} size={[4.9, 3.25, 0.08]} color="#284e56" />
      {!['P2-S001', 'P2-S002'].includes(chapter) && (
        <WorldSign
          title={
            pro
              ? 'CONCOURSE PLAZA'
              : dark
                ? 'CAMPUS RESTORATION'
                : chapter === 'L05' || chapter === 'L11'
                  ? 'THE ARCHIVE'
                  : chapter === 'L04'
                    ? 'ADDRESS DISTRICT'
                    : chapter === 'L07'
                      ? 'ENTERPRISE EXCHANGE'
                      : 'TRAINING GROUNDS'
          }
        />
      )}
      {[-10, -6, 6, 10].map((x) => (
        <group key={x}>
          <Box position={[x, 2.4, -7.6]} size={[2.5, 3.6, 0.1]} color="#75a7a9" />
          <Box position={[x, 2.4, -7.5]} size={[0.08, 3.6, 0.1]} color="#d1c8ac" />
          <Box position={[x, 2.4, -7.5]} size={[2.5, 0.08, 0.1]} color="#d1c8ac" />
          <Box position={[x, 4.4, -7.4]} size={[2.7, 0.2, 0.6]} color={brass} />
        </group>
      ))}
      {[-12, 12].map((x) => (
        <group key={x}>
          {[-6, 0, 6].map((z) => (
            <group key={z}>
              <Box position={[x, 2.8, z]} size={[0.6, 5.6, 0.6]} color="#ddd4bc" />
              <Box position={[x, 5.6, z]} size={[1.1, 0.2, 1.1]} color={brass} />
            </group>
          ))}
          <Box position={[x, 5.8, 0]} size={[0.7, 0.5, 18]} color={ink} />
          <Box position={[x, 1, -3]} size={[0.3, 2, 10]} color="#a8c0b6" />
        </group>
      ))}
      {[-17, 17, -23, 23].map((x, i) => (
        <Box
          key={x}
          position={[x, 2 + i, -20 - i * 4]}
          size={[6, 8 + i * 3, 7]}
          color={i % 2 ? '#a5b9b4' : '#8aa7a7'}
        />
      ))}
      {[-9, 9].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.45, -5]}>
            <cylinderGeometry args={[0.55, 0.4, 0.9, 7]} />
            <meshStandardMaterial color="#c6956a" />
          </mesh>
          <mesh position={[x, 1.7, -5]}>
            <icosahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color="#698f76" flatShading />
          </mesh>
        </group>
      ))}
      <mesh
        position={[0, 0.025, 4.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={() => useGame.getState().action('teleport')}
      >
        <ringGeometry args={[0.55, 0.65, 40]} />
        <meshBasicMaterial color="#428c86" />
      </mesh>
      <Box position={[-7, 0.6, 4]} size={[1.4, 0.12, 1.1]} color="#b7a783" />
      <Box
        position={cube ? [-6.8, 1.7, 4] : [-7, 0.95, 4]}
        size={[0.48, 0.48, 0.48]}
        color="#d8a34e"
        onClick={() => useGame.getState().action('grip')}
      />
    </>
  );
}
export function World() {
  const s = useGame(),
    menu = s.screen === 'menu',
    chapter = s.scene.startsWith('P2') ? s.scene : s.level;
  const classroom = !menu && (s.scene === 'P2-S001' || s.scene === 'P2-S002');
  const forge = !menu && (['P2-S004', 'P2-S005', 'P2-S006'].includes(s.scene) || s.scene.startsWith('END'));
  const tunnel = useOpening((o) => o.tunnel) || (!menu && s.scene === 'P2-S003');
  const nexus = !menu && ['P2-S004', 'P2-S005', 'P2-S006'].includes(s.scene);
  const names = useMemo(() => {
    if (menu) return ['PIP', 'KORI'];
    if (classroom) return s.scene === 'P2-S001' ? ['PROFESSOR'] : [];
    if (tunnel) return [];
    if (nexus) return ['PIP'];
    return activeNPCs(s.scene, s.journey.phase);
  }, [menu, s.level, classroom, s.scene, tunnel, nexus, s.journey.phase]);
  const storyPlace =
    !menu &&
    !classroom &&
    !nexus &&
    !tunnel &&
    s.journey.location !== 'training' &&
    s.journey.location !== 'laboratory';
  const labels: WorldLabel[] = [
    ...(!classroom && !forge && !nexus && !tunnel && !storyPlace
      ? s.network.devices.map((d) => ({
          id: `label-device-${d.id}`,
          name: d.id,
          kind: 'device' as const,
          type: d.kind,
          position: [d.position[0], d.position[1] + (d.kind === 'server' ? 2.3 : 1.9), d.position[2]] as [
            number,
            number,
            number,
          ],
        }))
      : []),
    ...names.map((name, i) => ({
      id: `label-npc-${name}`,
      name,
      kind: 'npc' as const,
      position: (name === 'PROFESSOR'
        ? [0, 2.2, -5]
        : [i % 2 === 0 ? -4 - i : 4 + i, 2.2, 2.5 - Math.floor(i / 2) * 4]) as [number, number, number],
    })),
  ];
  return (
    <div className="world">
      <Canvas shadows dpr={[1, 1.5]} camera={{ fov: 55, near: 0.1, far: 90 }} gl={{ antialias: true }}>
        <CameraRig menu={menu} />
        <DemoHighlight />
        <PduAnimation />
        <ProjectLabels labels={labels} />
        {!classroom && !nexus && !tunnel && !storyPlace && <Environment chapter={chapter} />}
        {storyPlace && <StoryLocation location={s.journey.location} />}
        {tunnel && <TransferTunnel />}
        {nexus && (
          <>
            <Nexus />
            <NexusCrowd />
          </>
        )}
        {!tunnel && <OpeningActors />}
        {classroom ? (
          <Laboratory />
        ) : forge ? (
          <Roleforge />
        ) : nexus || tunnel || storyPlace ? null : (
          <>
            {s.network.devices.map((d) => (
              <Hardware key={`${s.level}-${d.id}`} d={d} />
            ))}
            <Cables />
            {s.mode === 'freeplay' && <Racks />}
          </>
        )}
        {names.map((name, i) => (
          <Character
            key={name}
            name={name}
            position={
              name === 'PROFESSOR'
                ? [0, 0, -5]
                : [i % 2 === 0 ? -4 - i : 4 + i, 0, 2.5 - Math.floor(i / 2) * 4]
            }
          />
        ))}
      </Canvas>
      <LabelOverlay labels={labels} />
    </div>
  );
}

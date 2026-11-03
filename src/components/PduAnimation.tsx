import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, Html } from '@react-three/drei';
import { Group, Vector3 } from 'three';
import { useGame } from '../store';
import { usePdu, PDU_INTERVAL } from '../pduStore';
import { portAnchor } from '../engine/layout';
export function PduAnimation() {
  const s = useGame(),
    p = usePdu(),
    ref = useRef<Group>(null);
  const r = p.records.find((r) => r.id === p.active),
    event = r?.events[p.index];
  useFrame(() => {
    if (!ref.current || !r || !event) return;
    const d = s.network.devices.find((d) => d.id === event.device);
    if (!d) return;
    const next = r.events[p.index + 1],
      via = next?.inFrame;
    let a = new Vector3(d.position[0], d.position[1] + 2.8, d.position[2]),
      b = a.clone();
    if (p.playing && via && via.from === event.device && next.device !== event.device) {
      const from = s.network.devices.find((d) => d.id === via.from),
        to = s.network.devices.find((d) => d.id === via.to);
      const fp = from?.ports.find((p) => p.id === via.outPort),
        tp = to?.ports.find((p) => p.id === via.inPort);
      if (from && to && fp && tp) {
        a = new Vector3(...portAnchor(from, fp));
        b = new Vector3(...portAnchor(to, tp));
        a.y += 0.3;
        b.y += 0.3;
      }
    }
    const fraction =
      p.playing && s.settings.motion ? Math.min(1, (Date.now() - p.startedAt) / PDU_INTERVAL) : 0;
    ref.current.position.copy(a.lerp(b, fraction));
  });
  if (s.mode !== 'freeplay' || !r || r.snapshot !== s.network || !event) return null;
  const color = event.drop ? '#ff5e62' : event.phase === 'reply' ? '#ffd56c' : '#5dffc0';
  return (
    <group
      ref={ref}
      onClick={(e) => {
        e.stopPropagation();
        p.pause();
        s.open('pdu');
      }}
    >
      <mesh>
        <boxGeometry args={[0.48, 0.3, 0.06]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <Line
        points={[
          [-0.22, 0.12, 0.04],
          [0, -0.025, 0.04],
          [0.22, 0.12, 0.04],
        ]}
        color="#102d40"
        lineWidth={2}
      />
      <Html center position={[0, 0.45, 0]} zIndexRange={[12, 0]}>
        <button
          className="pdu-world-label"
          aria-label={`Inspect ${r.id} at ${event.device}`}
          onClick={(e) => {
            e.stopPropagation();
            p.pause();
            s.open('pdu');
          }}
        >
          {r.id} · {event.phase.toUpperCase()}
        </button>
      </Html>
    </group>
  );
}

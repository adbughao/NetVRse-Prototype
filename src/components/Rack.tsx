import { useGame } from '../store';
export function Racks() {
  const racks = useGame((s) => s.network.racks) || [];
  return (
    <>
      {racks.map((r) => (
        <group key={r.id} position={r.position}>
          <mesh position={[0, 0.08, 0]}>
            <boxGeometry args={[2.1, 0.16, 1.5]} />
            <meshStandardMaterial color="#243949" />
          </mesh>
          {[-0.94, 0.94].map((x) =>
            [-0.65, 0.65].map((z) => (
              <mesh key={`${x}/${z}`} position={[x, 1.9, z]}>
                <boxGeometry args={[0.12, 3.8, 0.12]} />
                <meshStandardMaterial color="#435d70" />
              </mesh>
            )),
          )}
          <mesh position={[0, 3.8, 0]}>
            <boxGeometry args={[2.1, 0.12, 1.5]} />
            <meshStandardMaterial color="#243949" />
          </mesh>
          {Array.from({ length: 6 }, (_, i) => (
            <mesh key={i} position={[0, 0.47 + i * 0.5, 0]}>
              <boxGeometry args={[1.9, 0.045, 1.25]} />
              <meshStandardMaterial color="#7592a7" />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

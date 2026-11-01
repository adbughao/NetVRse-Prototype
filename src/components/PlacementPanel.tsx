import { useState } from 'react';
import { useGame } from '../store';
import { getDevice } from '../engine/network';
import { mount, unmount, RACK_SLOTS } from '../engine/layout';
export function PlacementPanel() {
  const s = useGame(),
    d = getDevice(s.network, s.selected);
  const [rack, setRack] = useState(s.network.racks?.[0]?.id || ''),
    [slot, setSlot] = useState(0),
    [feedback, setFeedback] = useState('');
  return (
    <>
      <h3>Table & device placement</h3>
      <p>
        Move the whole workstation, including its table, equipment and cable anchors. Network settings stay
        with the device.
      </p>
      {s.mode !== 'freeplay' ? (
        <p>Campaign workstation positions are fixed.</p>
      ) : (
        <>
          <div className="chips">
            {['Left', 'Right', 'Forward', 'Back'].map((label, i) => (
              <button
                disabled={!!d.rackId}
                key={label}
                onClick={() =>
                  s.mutate((n) => {
                    getDevice(n, d.id).position[i < 2 ? 0 : 2] += i % 2 ? 1 : -1;
                  })
                }
              >
                {label}
              </button>
            ))}
          </div>
          <p>
            Position: {d.position.map((n) => n.toFixed(1)).join(', ')} ·{' '}
            {d.rackId ? `${d.rackId}, slot ${(d.rackSlot || 0) + 1}` : 'Table mounted'}
          </p>
          {['router', 'switch'].includes(d.kind) && (
            <>
              <h3>Rack mounting</h3>
              <label>
                Server rack
                <select aria-label="Server rack" value={rack} onChange={(e) => setRack(e.target.value)}>
                  {s.network.racks?.map((r) => (
                    <option key={r.id}>{r.id}</option>
                  ))}
                </select>
              </label>
              <label>
                Rack slot
                <select aria-label="Rack slot" value={slot} onChange={(e) => setSlot(Number(e.target.value))}>
                  {Array.from({ length: RACK_SLOTS }, (_, i) => (
                    <option key={i} value={i}>
                      Slot {i + 1}
                      {s.network.devices.some((q) => q.id !== d.id && q.rackId === rack && q.rackSlot === i)
                        ? ' · occupied'
                        : ''}
                    </option>
                  ))}
                </select>
              </label>
              <button
                disabled={!rack}
                onClick={() =>
                  s.mutate((n) =>
                    setFeedback(mount(n, d.id, rack, slot) || 'Device mounted. Cables follow the device.'),
                  )
                }
              >
                Mount in rack
              </button>
              <button
                disabled={!d.rackId}
                onClick={() =>
                  s.mutate((n) => {
                    unmount(n, d.id);
                    setFeedback('Device returned to its own table beside the rack.');
                  })
                }
              >
                Return to table
              </button>
            </>
          )}
          {feedback && <p role="status">{feedback}</p>}
          <button
            onClick={() => {
              s.mutate((n) => {
                n.devices = n.devices.filter((q) => q.id !== d.id);
                for (const c of n.cables) {
                  if (c.a?.device === d.id) c.a = null;
                  if (c.b?.device === d.id) c.b = null;
                }
              });
              s.open('inventory');
            }}
          >
            Return device to inventory
          </button>
        </>
      )}
    </>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { useGame } from '../store';
import { networkJourney } from '../engine/networkJourney';
export function NetworkJourney() {
  const s = useGame(),
    [source, setSource] = useState(s.network.devices.find((d) => d.kind === 'pc')?.id || ''),
    [destination, setDestination] = useState(
      s.network.devices.filter((d) => d.kind === 'pc')[1]?.ports[0].ip || '',
    ),
    [index, setIndex] = useState(0),
    [playing, setPlaying] = useState(false),
    [technical, setTechnical] = useState(false),
    [inspect, setInspect] = useState(false);
  const journey = useMemo(
    () => networkJourney(s.network, source, destination),
    [s.network, source, destination],
  );
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [s.network, source, destination]);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (index >= journey.stages.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, 2200);
    return () => clearTimeout(timer);
  }, [playing, index, journey]);
  const stage = journey.stages[Math.min(index, journey.stages.length - 1)];
  return (
    <section className="signal-lesson">
      <h3>SIGNAL · Network Journey</h3>
      <p>
        Follow a real ICMP reachability check through the current network. Changing its configuration resets
        this explanation so old results cannot be mistaken for new ones.
      </p>
      <label>
        Sending device
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          {s.network.devices.map((d) => (
            <option key={d.id}>{d.id}</option>
          ))}
        </select>
      </label>
      <label>
        Destination IP
        <input value={destination} onChange={(e) => setDestination(e.target.value)} />
      </label>
      <p role="status">
        {journey.result.ok ? 'Request and reply verified' : 'Blocked'}: {journey.result.message}
      </p>
      <div className="journey-path">
        {journey.result.path.map((id, i) => (
          <button key={`${id}-${i}`} aria-pressed={id === stage.device} onClick={() => s.select(id)}>
            {id}
            {i < journey.result.path.length - 1 ? ' →' : ''}
          </button>
        ))}
      </div>
      <small>Observed simulator path. Select a device to inspect its real settings.</small>
      <h3>
        Stage {index + 1} / {journey.stages.length}: {stage.title}
      </h3>
      <div className="journey-layer" key={index}>
        <b>{stage.layer}</b>
        <p>{stage.explanation}</p>
        {(technical || inspect) && <pre>{stage.headers.join('\n')}</pre>}
      </div>
      <div className="chips">
        <button onClick={() => setPlaying(true)} disabled={index === journey.stages.length - 1}>
          Play
        </button>
        <button onClick={() => setPlaying(false)}>Pause</button>
        <button
          disabled={!index}
          onClick={() => {
            setPlaying(false);
            setIndex(index - 1);
          }}
        >
          Previous Stage
        </button>
        <button
          disabled={index === journey.stages.length - 1}
          onClick={() => {
            setPlaying(false);
            setIndex(index + 1);
          }}
        >
          Next Stage
        </button>
        <button
          onClick={() => {
            setIndex(0);
            setPlaying(true);
          }}
        >
          Replay
        </button>
        <button
          onClick={() => {
            setIndex(0);
            setPlaying(false);
          }}
        >
          Reset
        </button>
        <button onClick={() => setInspect(!inspect)}>Inspect Layer / Header</button>
        <button onClick={() => setTechnical(!technical)}>
          {technical ? 'Show Simplified View' : 'Show Technical View'}
        </button>
      </div>
      <p>
        This inspector does not configure devices or award mission progress. Run the required diagnostic in
        the device console to complete its work order.
      </p>
    </section>
  );
}

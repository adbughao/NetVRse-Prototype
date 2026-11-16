import { create } from 'zustand';
import { useGame } from './store';
import { createPdu, type PduRecord } from './engine/pdu';
let timer: ReturnType<typeof setTimeout> | undefined;
let serial = 0;
export const PDU_INTERVAL = 1100;
interface PduState {
  records: PduRecord[];
  positions: Record<string, number>;
  active: string;
  index: number;
  playing: boolean;
  startedAt: number;
  send: (source: string, destination: string) => void;
  next: () => void;
  previous: () => void;
  play: () => void;
  pause: () => void;
  replay: () => void;
  clear: () => void;
  select: (id: string) => void;
  inspect: (index: number) => void;
}
export const usePdu = create<PduState>((set, get) => {
  const halt = () => {
    clearTimeout(timer);
    timer = undefined;
  };
  const record = () => get().records.find((r) => r.id === get().active);
  const allowed = () =>
    ['freeplay', 'student', 'professor'].includes(useGame.getState().mode) &&
    useGame.getState().screen === 'game' &&
    record()?.snapshot === useGame.getState().network;
  const schedule = () => {
    halt();
    timer = setTimeout(() => get().next(), PDU_INTERVAL);
  };
  return {
    positions: {},
    records: [],
    active: '',
    index: 0,
    playing: false,
    startedAt: 0,
    send: (source, destination) => {
      if (!['freeplay', 'student', 'professor'].includes(useGame.getState().mode) || useGame.getState().screen !== 'game') return;
      halt();
      const r = createPdu(useGame.getState().network, source, destination.trim(), `PDU-${++serial}`);
      set({
        records: [...get().records, r],
        positions: { ...get().positions, [r.id]: 0 },
        active: r.id,
        index: 0,
        playing: true,
        startedAt: Date.now(),
      });
      const game = useGame.getState();
      if (game.mode !== 'freeplay') game.event(`pdu-sent:${game.level}`);
      schedule();
    },
    next: () => {
      halt();
      const r = record();
      if (!allowed() || !r) {
        set({ playing: false });
        return;
      }
      const index = Math.min(get().index + 1, r.events.length - 1),
        playing = get().playing && index < r.events.length - 1;
      set({
        index,
        positions: { ...get().positions, [get().active]: index },
        playing,
        startedAt: Date.now(),
      });
      const game = useGame.getState();
      if (game.mode !== 'freeplay') game.event(`pdu-inspected:${game.level}`);
      if (game.mode !== 'freeplay' && index === r.events.length - 1) game.event(`pdu-complete:${game.level}`);
      if (playing) schedule();
    },
    previous: () => {
      halt();
      if (allowed()) {
        const index = Math.max(0, get().index - 1);
        set({ playing: false, index, positions: { ...get().positions, [get().active]: index } });
      }
    },
    play: () => {
      if (!allowed() || get().index >= (record()?.events.length || 0) - 1) return;
      set({ playing: true, startedAt: Date.now() });
      schedule();
    },
    pause: () => {
      halt();
      set({ playing: false });
    },
    replay: () => {
      halt();
      if (!allowed()) return;
      set({
        index: 0,
        positions: { ...get().positions, [get().active]: 0 },
        playing: true,
        startedAt: Date.now(),
      });
      schedule();
    },
    clear: () => {
      halt();
      set({ records: [], positions: {}, active: '', index: 0, playing: false });
    },
    select: (id) => {
      halt();
      if (get().records.some((r) => r.id === id))
        set({ active: id, index: get().positions[id] || 0, playing: false });
    },
    inspect: (index) => {
      halt();
      const r = record();
      if (r) {
        const position = Math.max(0, Math.min(index, r.events.length - 1));
        set({ playing: false, index: position, positions: { ...get().positions, [r.id]: position } });
        const game = useGame.getState();
        if (game.mode !== 'freeplay') game.event(`pdu-inspected:${game.level}`);
        if (game.mode !== 'freeplay' && position === r.events.length - 1) game.event(`pdu-complete:${game.level}`);
      }
    },
  };
});

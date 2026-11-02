import { create } from 'zustand';
import type { Panel } from './store';
let highestLayer = 22;
let demonstrating = false;
export function withDemoWindows(run: () => void) {
  demonstrating = true;
  try {
    run();
  } finally {
    demonstrating = false;
  }
}
export function nextWindowLayer() {
  highestLayer = Math.max(highestLayer, ...useWindows.getState().items.map((w) => w.z)) + 1;
  return highestLayer;
}
export interface FloatingWindow {
  id: string;
  kind: Exclude<Panel, null>;
  deviceId?: string;
  tab?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  minimized: boolean;
}
interface WindowState {
  cableChoice: 'straight' | 'cross';
  items: FloatingWindow[];
  epoch: number;
  drafts: Record<string, string>;
  generators: Record<string, { template: string; value: string }>;
  open: (kind: Exclude<Panel, null>, deviceId?: string, tab?: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  update: (id: string, patch: Partial<FloatingWindow>) => void;
  reset: () => void;
  closeForTravel: () => void;
}
function savedLayout(id: string) {
  try {
    return JSON.parse(localStorage.getItem('netvrse-window-layout') || '{}')[id] || {};
  } catch {
    return {};
  }
}
export function visibleGeometry(w: Pick<FloatingWindow, 'x' | 'y' | 'width' | 'height'>) {
  const vw = globalThis.innerWidth || 1440,
    vh = globalThis.innerHeight || 900;
  const width = Math.min(vw - 16, Math.max(280, w.width)),
    height = Math.min(vh - 16, Math.max(180, w.height));
  return {
    width,
    height,
    x: Math.max(8, Math.min(vw - width - 8, w.x)),
    y: Math.max(8, Math.min(vh - height - 8, w.y)),
  };
}
export const windowId = (kind: Exclude<Panel, null>, deviceId?: string, tab?: string) =>
  `${kind}${deviceId ? ':' + deviceId : ''}${tab ? ':' + tab : ''}`;
export const useWindows = create<WindowState>((set, get) => ({
  cableChoice: 'straight',
  items: [],
  epoch: 0,
  drafts: {},
  generators: {},
  closeForTravel: () =>
    set({
      items: get().items.filter((w) => w.kind === 'professor'),
      drafts: {},
      generators: {},
      epoch: get().epoch + 1,
    }),
  open: (kind, deviceId, tab) => {
    const id = windowId(kind, deviceId, tab);
    if (demonstrating)
      set({ items: get().items.filter((w) => w.kind === 'professor' || w.kind === 'work' || w.id === id) });
    const s = get();
    if (s.items.some((w) => w.id === id)) {
      get().focus(id);
      return;
    }
    const layout = savedLayout(id),
      i = s.items.length;
    set({
      items: [
        ...s.items,
        {
          id,
          kind,
          deviceId,
          tab,
          x: Math.max(8, Math.min((globalThis.innerWidth || 1440) - 340, layout.x ?? 360 + (i % 4) * 40)),
          y: Math.max(8, Math.min((globalThis.innerHeight || 900) - 100, layout.y ?? 85 + (i % 4) * 28)),
          width: layout.width ?? (kind === 'device' ? 565 : 470),
          height: layout.height ?? 560,
          z: nextWindowLayer(),
          minimized: false,
        },
      ],
    });
  },
  close: (id) => set({ items: get().items.filter((w) => w.id !== id) }),
  focus: (id) => {
    const z = nextWindowLayer();
    set({
      items: get().items.map((w) => (w.id === id ? { ...w, ...visibleGeometry(w), z, minimized: false } : w)),
    });
  },
  minimize: (id) => set({ items: get().items.map((w) => (w.id === id ? { ...w, minimized: true } : w)) }),
  update: (id, patch) => {
    const items = get().items.map((w) => (w.id === id ? { ...w, ...patch } : w));
    set({ items });
    try {
      localStorage.setItem(
        'netvrse-window-layout',
        JSON.stringify(
          Object.fromEntries(items.map((w) => [w.id, { x: w.x, y: w.y, width: w.width, height: w.height }])),
        ),
      );
    } catch {
      /* Layout is optional if browser storage is full. */
    }
  },
  reset: () => {
    set({
      items: get().items.map((w, i) => ({
        ...w,
        x: 30 + (i % 4) * 70,
        y: 80 + (i % 4) * 35,
        width: w.kind === 'device' ? 565 : 470,
        height: 560,
        minimized: false,
      })),
      epoch: get().epoch + 1,
    });
    localStorage.removeItem('netvrse-window-layout');
  },
}));

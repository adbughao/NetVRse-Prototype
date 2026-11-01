import { useRef, useEffect, useState, type ReactNode, type CSSProperties } from 'react';
import { useWindows } from '../windows';
export function WindowFrame({
  children,
  className = '',
  label,
  windowId,
  style,
  activationKey,
}: {
  children: ReactNode;
  className?: string;
  label: string;
  windowId?: string;
  style?: CSSProperties;
  activationKey?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [layer, setLayer] = useState(22);
  useEffect(() => {
    if (windowId || !['Story dialogue', 'SIGNAL dialogue'].includes(label)) return;
    const focus = () => setLayer(Math.max(22, ...useWindows.getState().items.map((w) => w.z)) + 1);
    window.addEventListener('netvrse-focus-dialogue', focus);
    return () => window.removeEventListener('netvrse-focus-dialogue', focus);
  }, [windowId, label]);
  useEffect(() => {
    if (!windowId) setLayer(Math.max(22, ...useWindows.getState().items.map((w) => w.z)) + 1);
  }, [activationKey, windowId]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !windowId) return;
    const observer = new ResizeObserver(() => {
      const rect = el.getBoundingClientRect();
      const w = useWindows.getState().items.find((w) => w.id === windowId);
      if (w && (Math.abs(w.width - rect.width) > 2 || Math.abs(w.height - rect.height) > 2))
        useWindows.getState().update(windowId, { width: rect.width, height: rect.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [windowId]);
  return (
    <section
      ref={ref}
      className={`movable-window ${className}`}
      aria-label={label}
      style={windowId ? { ...style, resize: 'none' } : style || { zIndex: layer }}
      onPointerDown={(e) => {
        if (windowId) useWindows.getState().focus(windowId);
        else setLayer(Math.max(layer, ...useWindows.getState().items.map((w) => w.z)) + 1);
        if (
          (e.target as HTMLElement).closest('button,input,select,textarea,a') ||
          !(e.target as HTMLElement).closest('header,.dialogue-heading,.drag-handle')
        )
          return;
        const el = ref.current!,
          rect = el.getBoundingClientRect(),
          dx = e.clientX - rect.left,
          dy = e.clientY - rect.top;
        el.style.position = 'fixed';
        el.style.transform = 'none';
        el.style.margin = '0';
        el.style.left = `${rect.left}px`;
        el.style.top = `${rect.top}px`;
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = `${rect.width}px`;
        el.style.height = `${rect.height}px`;
        const move = (ev: PointerEvent) => {
          el.style.left = `${Math.max(0, Math.min(innerWidth - 80, ev.clientX - dx))}px`;
          el.style.top = `${Math.max(0, Math.min(innerHeight - 50, ev.clientY - dy))}px`;
        };
        const up = () => {
          if (windowId)
            useWindows
              .getState()
              .update(windowId, { x: parseFloat(el.style.left), y: parseFloat(el.style.top) });
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
      }}
    >
      {children}
      {windowId &&
        ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map((edge) => (
          <span
            key={edge}
            className={`resize-edge resize-${edge}`}
            role="separator"
            aria-label={`Resize ${label} ${edge}`}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.preventDefault();
              const el = ref.current!,
                r = el.getBoundingClientRect(),
                sx = e.clientX,
                sy = e.clientY;
              const move = (ev: PointerEvent) => {
                const dx = ev.clientX - sx,
                  dy = ev.clientY - sy;
                const width = Math.max(
                    280,
                    r.width + (edge.includes('e') ? dx : edge.includes('w') ? -dx : 0),
                  ),
                  height = Math.max(180, r.height + (edge.includes('s') ? dy : edge.includes('n') ? -dy : 0));
                let x = edge.includes('w') ? r.right - width : r.left,
                  y = edge.includes('n') ? r.bottom - height : r.top;
                x = Math.max(0, x);
                y = Math.max(0, y);
                useWindows.getState().update(windowId, {
                  x,
                  y,
                  width: Math.min(innerWidth - x, width),
                  height: Math.min(innerHeight - y, height),
                });
              };
              const up = () => {
                window.removeEventListener('pointermove', move);
                window.removeEventListener('pointerup', up);
              };
              window.addEventListener('pointermove', move);
              window.addEventListener('pointerup', up);
            }}
          />
        ))}
    </section>
  );
}

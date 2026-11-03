import { useEffect, useState } from 'react';
import { useGame } from '../store';
import { useDemo, type Step } from '../engine/demo';
import { useTeachingDemo } from '../engine/teachingDemo';
import { makeScenario } from '../engine/scenarios';
export function actionCue(step?: Step) {
  if (!step) return undefined;
  const command =
    step.label.match(/^Select (.+) in \S+ Command Generator$/)?.[1] ||
    step.label.match(/^Copy (.+) to \S+ terminal$/)?.[1] ||
    step.label.match(/^Execute \S+: (.+)$/)?.[1];
  return {
    label: step.label,
    device: step.target?.device,
    control: step.target?.control,
    port: step.target?.port,
    command,
    level: step.id.slice(0, 3),
  };
}
export function useDemoAction() {
  const s = useGame(),
    d = useDemo(),
    t = useTeachingDemo();
  if (s.screen !== 'game') return undefined;
  if (t.active && s.level === t.level)
    return {
      ...actionCue(t.steps[Math.max(0, t.index - 1)])!,
      next: actionCue(t.steps[t.index]),
      key: `teaching:${t.level}:${t.index}`,
    };
  if (s.mode === 'professor' && !s.teachingPreview && d.scenarioLevel === s.level && d.status !== 'idle')
    return {
      ...actionCue(d.steps[Math.max(0, d.index - 1)])!,
      next: actionCue(d.steps[d.index]),
      key: `professor:${s.level}:${d.index}`,
    };
  return undefined;
}
type Cue = NonNullable<ReturnType<typeof actionCue>>;
function nodesFor(cue: Cue, upcoming = false): HTMLElement[] {
  const roots = cue.device
    ? Array.from(document.querySelectorAll<HTMLElement>('[data-demo-device]')).filter(
        (n) => n.dataset.demoDevice === cue.device,
      )
    : [document.body];
  const nodes: HTMLElement[] = [];
  const add = (selector: string) =>
    roots.forEach((root) => nodes.push(...Array.from(root.querySelectorAll<HTMLElement>(selector))));
  if (cue.control === 'generator') {
    add('[data-demo-control="generator:template"]');
    add('[data-demo-control="generator:parameter"]');
  } else if (cue.control === 'copy')
    add(upcoming ? '[data-demo-control="generator:copy"]' : '[data-demo-control="terminal:command"]');
  else if (cue.control === 'execute') {
    add('[data-demo-control="terminal:execute"]');
    if (!upcoming) {
      add('[data-demo-control="terminal:command"]');
      roots.forEach((root) =>
        nodes.push(
          ...Array.from(root.querySelectorAll<HTMLElement>('[data-demo-command]'))
            .filter((n) => n.dataset.demoCommand === cue.command)
            .slice(-1),
        ),
      );
    }
  } else if (/Attach end/.test(cue.label) && cue.port)
    add(`[data-demo-control="port:${CSS.escape(cue.port)}"]`);
  else if (/Configure .+ using the device interface editor/.test(cue.label)) {
    const port = cue.label.match(/^Configure \S+ \/ (\S+)/)?.[1];
    if (port) {
      const before = makeScenario(cue.level)
        .devices.find((d) => d.id === cue.device)
        ?.ports.find((p) => p.id === port);
      const after = makeScenario(cue.level, true)
        .devices.find((d) => d.id === cue.device)
        ?.ports.find((p) => p.id === port);
      const scope = `details[data-demo-interface="${CSS.escape(port)}"]`;
      add(`${scope} [data-demo-control="interface:apply"]`);
      if (after)
        for (const key of Object.keys(after) as (keyof typeof after)[])
          if (JSON.stringify(after[key]) !== JSON.stringify(before?.[key])) add(`${scope} [name="${key}"]`);
    }
  } else if (/Apply .+ settings/.test(cue.label)) {
    const field = cue.label.match(/^Apply \S+ (\S+) settings/)?.[1];
    if (field === 'gateway' || field === 'dns') {
      add(`[name="${field}"]`);
      add('[data-demo-control="host:apply"]');
    } else if (field === 'http') add('[data-demo-control="http:enabled"]');
    else if (field === 'records') {
      add('[name="name"], [name="address"], [data-demo-control="dns:save"]');
    } else if (field === 'pool') add('[data-demo-control="pool:state"]');
    else {
      add('.tabs button.active');
      add('form button');
      add('input');
    }
  } else if (/Open the console/.test(cue.label)) add('[data-demo-control="tab:terminal"]');
  else if (/Inspect cable/.test(cue.label)) {
    nodes.push(
      ...Array.from(
        document.querySelectorAll<HTMLElement>(
          '[data-demo-control="cable:take"], [data-demo-panel="links"] .link-card',
        ),
      ).slice(0, 2),
    );
  } else if (/work order|practical demonstration/.test(cue.label))
    nodes.push(
      ...Array.from(document.querySelectorAll<HTMLElement>('[data-demo-panel="work"] .panel-header')),
    );
  else if (/Inspect |Diagnose /.test(cue.label)) add('.device-heading');
  else if (/movement controller/.test(cue.label)) add('[aria-label="Left thumbstick"]');
  else if (/training cube/.test(cue.label)) add('[aria-label="Left grip"]');
  else if (/tutorial dialogue/.test(cue.label)) add('[aria-label="A Next dialogue"]');
  else if (/previous tutorial/.test(cue.label)) add('[aria-label="B Previous dialogue"]');
  return [...new Set(nodes)];
}
interface Ring {
  target: string;
  x: number;
  y: number;
  width: number;
  height: number;
  upcoming: boolean;
}
function visibleRect(el: HTMLElement): DOMRect | undefined {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height || r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth)
    return;
  let parent = el.parentElement;
  while (parent) {
    if (/(auto|hidden|scroll)/.test(getComputedStyle(parent).overflowY)) {
      const b = parent.getBoundingClientRect();
      if (r.top < b.top || r.bottom > b.bottom) return;
    }
    parent = parent.parentElement;
  }
  return r;
}
export function DemoActionOverlay() {
  const cue = useDemoAction(),
    [rings, setRings] = useState<Ring[]>([]);
  const key = cue?.key;
  useEffect(() => {
    if (!cue) {
      setRings([]);
      return;
    }
    let frame = 0,
      last = 0,
      signature = '';
    const focusTimer = setTimeout(() => {
      const nodes = nodesFor(cue);
      const echo = nodes.find((n) => n.dataset.demoCommand);
      if (echo?.parentElement?.classList.contains('terminal'))
        echo.parentElement.scrollTop = echo.parentElement.scrollHeight;
      nodes[0]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }, 180);
    const measure = (time: number) => {
      if (time - last > 160) {
        last = time;
        const candidates = [
          ...nodesFor(cue).map((el) => ({ el, upcoming: false })),
          ...(cue.next ? nodesFor(cue.next, true).map((el) => ({ el, upcoming: true })) : []),
        ];
        const next = candidates.flatMap(({ el, upcoming }) => {
          const r = visibleRect(el);
          return r
            ? [
                {
                  x: r.x,
                  y: r.y,
                  width: r.width,
                  height: r.height,
                  upcoming,
                  target:
                    el.dataset.demoControl ||
                    (el.dataset.demoCommand
                      ? 'command-echo'
                      : el.getAttribute('name') || el.tagName.toLowerCase()),
                },
              ]
            : [];
        });
        const nextSignature = JSON.stringify(next);
        if (nextSignature !== signature) {
          signature = nextSignature;
          setRings(next);
        }
      }
      frame = requestAnimationFrame(measure);
    };
    frame = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(focusTimer);
    };
    // A step key changes for every actual playback action, including backward replay.
  }, [key]);
  return (
    <div className="demo-overlay-layer" aria-label="Demonstration action highlights">
      {rings.map((r, i) => (
        <div
          key={i}
          className={`demo-action-ring ${r.upcoming ? 'next-control' : ''}`}
          data-demo-highlight={r.target}
          style={{ left: r.x - 3, top: r.y - 3, width: r.width + 6, height: r.height + 6 }}
        >
          <span>{r.upcoming ? 'NEXT CONTROL' : 'DEMO ACTION'}</span>
        </div>
      ))}
    </div>
  );
}

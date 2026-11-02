import { it, expect } from 'vitest';
import { makeScenario } from '../../src/engine/scenarios';
import { solutionGuide, exactSolution } from '../../src/engine/solutionGuide';
import { taskHint } from '../../src/engine/taskHints';
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s guide validates its real authored solution without changing state',
  (level) => {
    const n = makeScenario(level, true),
      before = JSON.stringify(n),
      steps = solutionGuide(level);
    expect(steps.length).toBeGreaterThan(0);
    for (const step of steps) expect(step.valid(n), step.id).toBe(true);
    expect(JSON.stringify(n)).toBe(before);
  },
);
it('direct answers expose exact route values and interface fields rather than generic advice', () => {
  const n = makeScenario('L10');
  const text = exactSolution('L10', n);
  expect(text).toContain('ip route');
  expect(text).toContain('configure terminal');
  expect(text).toContain('next hop');
  expect(text).toContain('ping ');
});
it('L01 direct help supplies a full concrete secret and requires the student to apply it', () => {
  const n = makeScenario('L01'),
    before = JSON.stringify(n),
    hint = taskHint('L01', n, [], '', 3, 'config');
  expect(hint.text).toContain('enable secret demo-protected');
  expect(hint.text).toContain('hostname SW-LAB');
  expect(hint.text).toContain('apply them yourself');
  expect(JSON.stringify(n)).toBe(before);
});

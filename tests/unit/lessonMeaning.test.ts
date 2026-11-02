import { beforeAll, it, expect, vi } from 'vitest';
import {
  meanings,
  curriculumIssues,
  operationTopics,
  explainOperation,
} from '../../src/engine/lessonMeaning';
import { teachingLines } from '../../src/engine/teachingConversation';
let plan: typeof import('../../src/engine/demo').plan;
beforeAll(async () => {
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => {}, removeItem: () => {} });
  plan = (await import('../../src/engine/demo')).plan;
});
it('all declared prerequisite concepts are introduced no later than the concept that uses them', () => {
  expect(curriculumIssues()).toEqual([]);
});
it.each(Array.from({ length: 13 }, (_, i) => `L${String(i).padStart(2, '0')}`))(
  '%s explains every demo and guided action with definition, meaning and purpose',
  (level) => {
    for (const step of plan(level)) {
      expect(step.explanation, step.label).toContain('Definition:');
      expect(step.explanation, step.label).toContain('Meaning:');
      expect(step.explanation, step.label).toContain('Why we do it:');
      for (const id of operationTopics(step.label, level))
        expect(
          meanings[id].level <= level,
          `${level} ${step.label}: ${id} first appears in ${meanings[id].level}`,
        ).toBe(true);
    }
    // L00 uses its authored orientation conversation, not the generated training conversation.
    for (const line of level === 'L00' ? [] : teachingLines(level)) {
      expect(line.text, line.id).toContain('Definition:');
      expect(line.text, line.id).toContain('Meaning:');
      expect(line.text, line.id).toContain('Why we do it:');
      for (const id of line.topics || [])
        expect(meanings[id].level <= level, `${line.id}: ${id} is not introduced yet`).toBe(true);
    }
  },
);
it('every prerequisite points to actual earlier teaching content rather than an unused catalog entry', () => {
  for (const m of Object.values(meanings)) {
    const source =
      teachingLines(m.level)
        .map((l) => l.text)
        .join('\n') +
      plan(m.level)
        .map((s) => s.explanation)
        .join('\n');
    expect(source, m.name).toContain(m.definition);
    expect(source, m.name).toContain(m.why);
  }
});
it('attachment is a cable action, not an EXEC end command; a local DHCP renewal does not teach a nonexistent relay', () => {
  expect(operationTopics('Attach end A: PC-01 / ETH0', 'L01')).not.toContain('modes');
  expect(
    plan('L08')
      .filter((s) => /Renew/.test(s.label))
      .every((s) => !operationTopics(s.label, 'L08').includes('relay')),
  ).toBe(true);
});
it('actual command parameters are explained as destination, mask, next hop, name and secret values', () => {
  expect(explainOperation('Execute R1: ip route 172.16.30.0 255.255.255.0 172.16.12.2', 'L10')).toContain(
    '172.16.12.2 is the adjacent next-hop router',
  );
  expect(explainOperation('Execute SW-01: hostname SW-LAB', 'L01')).toContain(
    'SW-LAB is the hostname parameter',
  );
  expect(explainOperation('Execute SW-01: enable secret demo-protected', 'L01')).toContain(
    'demo-protected is the secret parameter',
  );
  expect(explainOperation('Execute PC-01: ping 192.168.1.20', 'L01')).toContain(
    '192.168.1.20 is the destination parameter',
  );
});

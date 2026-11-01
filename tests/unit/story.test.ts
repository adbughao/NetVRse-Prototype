import { expect, it } from 'vitest';
import { dialogueGate } from '../../src/engine/storyGates';
import { makeScenario } from '../../src/engine/scenarios';
it('cannot announce a link success before a physical link exists', () => {
  expect(dialogueGate('DL-0068', makeScenario('L00'), [])).toContain('Attach');
  expect(dialogueGate('DL-0068', makeScenario('L00', true), [])).toBeNull();
});
it('requires the actual tutorial interaction rather than advancing text', () => {
  expect(dialogueGate('DL-0062', makeScenario('L00'), [])).toContain('hostname');
  expect(dialogueGate('DL-0062', makeScenario('L00'), ['hostname'])).toBeNull();
});

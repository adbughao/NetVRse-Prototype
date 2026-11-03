import { it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LearningText, ActionSteps } from '../../src/components/LearningText';
it('formats semantic memory boxes and bold terms without interpreting arbitrary HTML', () => {
  const html = renderToStaticMarkup(
    createElement(LearningText, {
      text: 'SIGNAL — IPv4\nDefinition: An IPv4 address identifies an interface.\nMeaning: Use `hostname SW-LAB`.\nWhy we do it: **Know your device**. <script>bad</script>',
    }),
  );
  expect(html).toContain('note-definition');
  expect(html).toContain('note-meaning');
  expect(html).toContain('note-why');
  expect(html).toContain('<code>hostname SW-LAB</code>');
  expect(html).toContain('<strong>Know your device</strong>');
  expect(html).not.toContain('<script>');
});
it('numbers action sentences without splitting dotted IP addresses', () => {
  const html = renderToStaticMarkup(
    createElement(ActionSteps, { text: 'Click PC-01. Execute ping 192.168.1.20. Read the reply.' }),
  );
  expect(html.match(/<li>/g)).toHaveLength(3);
  expect(html).toContain('192.168.1.20');
});

import axe from 'axe-core';

// jsdom has no layout, so colour contrast is checked in the browser tests instead.
export async function axeViolations(node: Element): Promise<string[]> {
  const result = await axe.run(node, { rules: { 'color-contrast': { enabled: false } } });
  return result.violations.map(v => `${v.id}: ${v.nodes.length}`);
}

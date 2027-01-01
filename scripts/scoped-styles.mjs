import postcss from 'postcss';

// Count only the eligible rules. A merged stylesheet must not earn credit
// for its unrelated styles or allow the same rule to count twice.
export function countScopedStyles(css) {
  const bytes = { collection: 0, flagship: 0 };
  postcss.parse(css, { from: undefined }).walkRules(rule => {
    if (rule.nodes.some(node => node.type === 'rule' || node.type === 'atrule')) return;
    // Grant credit only for a direct scope at the start of every selector.
    // An exclusion such as main:not(.ri-page) belongs to the shared budget.
    const selectors = rule.selectors;
    if (selectors.every(selector => /^(?:main)?\.ri-(?:feature|page)(?![\w-])/.test(selector))) {
      bytes.flagship += Buffer.byteLength(rule.toString());
    } else if (selectors.every(selector => /^(?:main)?\.edition(?:-teaser)?(?![\w-])/.test(selector))) {
      bytes.collection += Buffer.byteLength(rule.toString());
    }
  });
  return bytes;
}

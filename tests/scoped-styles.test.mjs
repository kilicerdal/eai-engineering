import test from 'node:test';
import assert from 'node:assert/strict';
import { countScopedStyles } from '../scripts/scoped-styles.mjs';

test('release style credits survive bundling, comments and media queries', () => {
  const release = '.ri-page .price{content:"¢"}';
  const collection = '.edition-teaser{color:red}';
  const merged = '/* header */.other{display:flex}@media screen{' + collection + release + '}';
  assert.deepEqual(countScopedStyles(merged), {
    collection: Buffer.byteLength(collection),
    flagship: Buffer.byteLength(release),
  });
  assert.equal(countScopedStyles(release).flagship, countScopedStyles(merged).flagship);
});

test('unrelated selectors and mixed rules cannot claim extra style budget', () => {
  assert.deepEqual(countScopedStyles('.ri-page-other,.ri-page{color:red}.edition,.other{color:red}'), {
    collection: 0, flagship: 0,
  });
  const shared = '.ri-feature.edition{padding:1em}';
  assert.deepEqual(countScopedStyles(shared), { collection: 0, flagship: shared.length });
});

test('scope names inside exclusions, alternatives or attributes do not earn credit', () => {
  const shared = 'main:not(.ri-page,.studio-page){color:red}:is(.edition,.common){color:blue}[data-page=".ri-feature"]{color:green}';
  const scoped = 'main.ri-page .item{color:red}';
  assert.deepEqual(countScopedStyles(shared + scoped), { collection: 0, flagship: scoped.length });
});

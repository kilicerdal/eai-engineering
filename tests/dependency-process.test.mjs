import test from 'node:test';
import assert from 'node:assert/strict';
import crossSpawn from 'cross-spawn';

test('the locked process launcher preserves literal arguments without a shell', () => {
  const args = ['two words', 'double"quote', 'back\\slash', '&literal', ''];
  const result = crossSpawn.sync(process.execPath,
    ['-e', 'process.stdout.write(JSON.stringify(process.argv.slice(1)))', ...args],
    {encoding: 'utf8', timeout: 10000});
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), args);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { orderWorkflow } from '../src/core.mjs';

test('orders a diamond-shaped workflow with a shared prerequisite once', () => {
  const plan = orderWorkflow([
    { id: 'publish', needs: ['lint', 'test'] },
    { id: 'lint', needs: ['build'] },
    { id: 'test', needs: ['build'] },
    { id: 'build', needs: [] },
  ]);

  assert.equal(plan.length, 4);
  assert.deepEqual([...plan].sort(), ['build', 'lint', 'publish', 'test']);
  assert.ok(plan.indexOf('build') < plan.indexOf('lint'));
  assert.ok(plan.indexOf('build') < plan.indexOf('test'));
  assert.ok(plan.indexOf('lint') < plan.indexOf('publish'));
  assert.ok(plan.indexOf('test') < plan.indexOf('publish'));
});

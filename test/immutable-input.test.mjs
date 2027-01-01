import test from 'node:test';
import assert from 'node:assert/strict';
import { orderWorkflow } from '../src/core.mjs';

function assertRespectsDependencies(plan, nodes) {
  for (const node of nodes) {
    for (const dep of node.needs) {
      assert.ok(plan.indexOf(dep) < plan.indexOf(node.id), `${dep} must precede ${node.id}`);
    }
  }
}

test('planning does not mutate frozen workflow input and can be repeated', () => {
  const nodes = [
    { id: 'deploy', needs: ['test', 'build'] },
    { id: 'test', needs: ['build'] },
    { id: 'build', needs: [] },
  ];
  const snapshot = JSON.parse(JSON.stringify(nodes));
  for (const node of nodes) Object.freeze(node.needs);
  for (const node of nodes) Object.freeze(node);
  Object.freeze(nodes);

  const first = orderWorkflow(nodes);
  const second = orderWorkflow(nodes);

  assertRespectsDependencies(first, nodes);
  assertRespectsDependencies(second, nodes);
  assert.deepEqual(nodes, snapshot);
});

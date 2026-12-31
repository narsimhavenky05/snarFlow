import assert from 'node:assert/strict';
import { orderWorkflow } from '../src/core.mjs';
assert.deepEqual(orderWorkflow([{id:'b',needs:['a']},{id:'a',needs:[]}]),['a','b']);
assert.throws(()=>orderWorkflow([{id:'a',needs:['a']}]),TypeError);
assert.throws(()=>orderWorkflow([{id:'a',needs:['missing']}]),TypeError);

const ordered = orderWorkflow([
  { id: 'publish', needs: ['build'] },
  { id: 'lint', needs: [] },
  { id: 'build', needs: [] },
]);
assert.deepEqual([...ordered].sort(), ['build', 'lint', 'publish']);
assert.ok(ordered.indexOf('build') < ordered.indexOf('publish'));

assert.throws(() => orderWorkflow([
  { id: 'build', needs: [] },
  { id: 'build', needs: [] },
]), TypeError);
assert.throws(() => orderWorkflow([{ id: 'build', needs: '' }]), TypeError);
assert.throws(() => orderWorkflow([
  { id: 'a', needs: ['b'] },
  { id: 'b', needs: ['c'] },
  { id: 'c', needs: ['a'] },
]), TypeError);

import assert from 'node:assert/strict';
import { orderWorkflow } from '../src/core.mjs';
assert.deepEqual(orderWorkflow([{id:'b',needs:['a']},{id:'a',needs:[]}]),['a','b']);
assert.throws(()=>orderWorkflow([{id:'a',needs:['a']}]),TypeError);
assert.throws(()=>orderWorkflow([{id:'a',needs:['missing']}]),TypeError);

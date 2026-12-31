export function orderWorkflow(nodes) {
  if (!Array.isArray(nodes)) throw new TypeError('nodes must be an array');
  const map=new Map();
  for (const n of nodes) {
    if (!n || typeof n.id!=='string' || !n.id || map.has(n.id) || !Array.isArray(n.needs) || n.needs.some(x=>typeof x!=='string')) throw new TypeError('invalid node');
    map.set(n.id,n.needs);
  }
  const visiting=new Set(), done=new Set(), result=[];
  function visit(id) {
    if (done.has(id)) return;
    if (!map.has(id)) throw new TypeError('missing dependency');
    if (visiting.has(id)) throw new TypeError('cycle detected');
    visiting.add(id); for (const dep of map.get(id)) visit(dep);
    visiting.delete(id); done.add(id); result.push(id);
  }
  for (const id of map.keys()) visit(id);
  return result;
}

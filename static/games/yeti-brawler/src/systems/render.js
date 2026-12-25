// Draw order: things lower on the screen (bigger y) are in front. Stable for equal y.
export function depthSort(list) {
  return list.map((e, i) => [e, i]).sort((a, b) => a[0].y - b[0].y || a[1] - b[1]).map((p) => p[0]);
}

// The boss is big enough to hide Hugo. Sharing its lane, Hugo is drawn on top; well behind it, he shows through (ghost).
const COVER_X = 80, SAME_LANE = 24;
export function drawPlan(list, p, boss) {
  const order = depthSort(list);
  if (!boss || boss.state === "under" || boss.state === "deleted" || Math.abs(boss.x - p.x) > COVER_X || boss.y < p.y) return { order, ghost: false };
  if (boss.y - p.y >= SAME_LANE) return { order, ghost: true };
  order.splice(order.indexOf(p), 1);
  order.splice(order.indexOf(boss) + 1, 0, p);
  return { order, ghost: false };
}

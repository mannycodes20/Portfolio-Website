// Cell numbers run left to right, then top to bottom.
export const size = 18;
export const directions = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -size, ArrowDown: size };
export function newRound() {
  return { body: [169, 168, 167], food: 175, delta: 1, phase: "Ready" };
}
export function advance(round, dir, random = Math.random) {
  const { body, food, delta } = round;
  const move = dir && dir !== -delta ? dir : delta;
  const head = body[0] + move;
  const eats = head === food;
  const tail = eats ? body : body.slice(0, -1);
  const crossEdge = Math.abs(move) === 1 && Math.floor(head / size) !== Math.floor(body[0] / size);
  if (head < 0 || head >= size * size || crossEdge || tail.includes(head))
    return { ...round, phase: "Game over" };
  const next = { body: [head, ...tail], food, delta: move, phase: "Playing" };
  if (eats) {
    const free = Array.from({ length: size * size }, (_, i) => i).filter((i) => !next.body.includes(i));
    if (!free.length) return { ...next, phase: "You won!", food: -1 };
    next.food = free[Math.floor(random() * free.length)];
  }
  return next;
}

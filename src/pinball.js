// Coordinates and speeds are in table units and units per second.
export const rails = [
  [10, 75, 10, 340],
  [10, 75, 34, 33],
  [34, 33, 85, 12],
  [85, 12, 222, 12],
  [222, 12, 278, 32],
  [278, 32, 310, 74],
  [310, 74, 310, 460],
  [282, 91, 282, 460],
  [10, 340, 32, 374],
  [32, 374, 76, 397],
  [282, 340, 260, 374],
  [260, 374, 216, 397],
  [42, 280, 42, 327],
  [42, 327, 83, 353],
  [83, 353, 42, 280],
  [250, 280, 250, 327],
  [250, 327, 209, 353],
  [209, 353, 250, 280],
  [38, 167, 57, 194],
  [254, 167, 235, 194],
];
export const bumpers = [
  [90, 107, 24],
  [201, 107, 24],
  [146, 182, 27],
  [81, 240, 14],
  [211, 240, 14],
];
const ready = () => ({ x: 296, y: 422, vx: 0, vy: 0, live: false });
export function table() {
  return { ...ready(), score: 0, balls: 3, lit: [], angles: [0.43, 0.43] };
}
export function launch(t) {
  if (!t.balls) Object.assign(t, table());
  if (!t.live) Object.assign(t, { live: true, vy: -875 - Math.random() * 50 });
}
export function flipper(t, i) {
  const x = i ? 216 : 76,
    a = t.angles[i];
  return [x, 397, x + (i ? -1 : 1) * 57 * Math.cos(a), 397 + 57 * Math.sin(a)];
}
export function step(t, held, dt, sound) {
  // Resolve a collision against the closest point of a rail, paddle or round bumper.
  function collide([x, y, u, v], width, kick = 0) {
    const dx = u - x,
      dy = v - y;
    const f = Math.max(0, Math.min(1, ((t.x - x) * dx + (t.y - y) * dy) / (dx * dx + dy * dy || 1)));
    const a = t.x - x - f * dx,
      b = t.y - y - f * dy,
      d = Math.hypot(a, b) || 0.001;
    const depth = width + 8 - d;
    if (depth <= 0) return false;
    const nx = a / d,
      ny = b / d;
    t.x += nx * depth;
    t.y += ny * depth;
    const speed = t.vx * nx + t.vy * ny;
    if (speed >= 0 && !kick) return false;
    const impulse = Math.max(0, -1.8 * speed) + kick;
    t.vx += nx * impulse;
    t.vy += ny * impulse;
    return true;
  }
  for (let i = 0; i < 2; i++) {
    const prev = t.angles[i];
    t.angles[i] = held[i] ? Math.max(-0.48, prev - 16 * dt) : Math.min(0.43, prev + 10 * dt);
    if (t.live) collide(flipper(t, i), 7, prev > t.angles[i] ? 530 : 0);
  }
  if (!t.live) return;
  t.vy += 675 * dt;
  t.x += t.vx * dt;
  t.y += t.vy * dt;
  for (const rail of rails) collide(rail, 3);
  // A one-way gate stops a returning ball from falling into the plunger.
  if (t.y < 83 && t.vy > 0) collide([280, 90, 310, 90], 2);
  bumpers.forEach(([x, y, r], i) => {
    t.lit[i] = Math.max(0, (t.lit[i] || 0) - dt);
    if (collide([x, y, x, y], r, t.lit[i] ? 0 : 140) && !t.lit[i]) {
      t.score += i > 2 ? 50 : 100;
      t.lit[i] = 0.14;
      sound(570 + i * 85, 0.18, 1180);
    }
  });
  const speed = Math.hypot(t.vx, t.vy);
  if (speed > 925) {
    t.vx *= 925 / speed;
    t.vy *= 925 / speed;
  }
  if (t.y > 477 || t.x < 0 || t.x > 320 || t.y < 0) {
    t.balls--;
    Object.assign(t, ready());
    sound(280, 0.32, 65);
  }
}

export function paint(c, t) {
  c.save();
  c.scale(2, 2);
  c.fillStyle = "#161d45";
  c.fillRect(0, 0, 320, 470);
  function line([x, y, u, v], color, width) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.lineCap = "round";
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  function dot(x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function text(s, x, y, size, color) {
    c.fillStyle = color;
    c.font = "bold " + size + "px monospace";
    c.textAlign = "center";
    c.fillText(s, x, y);
  }
  for (let i = 1; i < 85; i++)
    dot(18 + ((i * 117) % 259), 30 + ((i * 277) % 320), i % 3 ? 0.7 : 1.3, "#99cfff");
  for (let x = 18; x < 282; x += 26) line([146, 268, x, 395], "#283268", 1);
  for (let i = 0; i < 7; i++) line([48, 272 + i * i * 3, 244, 272 + i * i * 3], "#283268", 1);
  text("★  ORBIT  ★", 146, 55, 20, "#ffda82");
  text("P I N B A L L", 146, 70, 10, "#f6adbb");
  text("✦", 146, 265, 29, "#ffd784");
  for (const [i, rail] of rails.entries()) {
    line(rail, i > 11 ? "#fb6c88" : "#498de9", 7);
    line(rail, i > 11 ? "#ffef9b" : "#b7faff", 2);
  }
  line([284, 90, 307, 90], "#ffbc76", 3);
  for (let j = 0; j < 6; j++) line([290, 435 + j * 5, 302, 433 + j * 5], "#ebae81", 3);
  bumpers.forEach(([x, y, r], i) => {
    dot(x, y, r + 2, "#ffd083");
    dot(x, y, r - 1, "#452454");
    dot(x, y, r - 5, t.lit[i] ? "#fff" : i > 2 ? "#6dd2fe" : "#ff657a");
    text(i > 2 ? "50" : "100", x, y + 4, 12, "#241832");
  });
  for (let i = 0; i < 2; i++) {
    const p = flipper(t, i);
    line(p, "#eb7448", 15);
    line(p, "#ffe393", 9);
    dot(...p.slice(0, 2), 3, "#862f4c");
  }
  if (t.balls) {
    dot(t.x, t.y, 9, "#162038");
    dot(t.x, t.y, 8, "#91adc7");
    dot(t.x - 2, t.y - 2, 5, "#ebfffe");
    dot(t.x - 3, t.y - 4, 2, "white");
  }
  if (!t.live) text(t.balls ? "LAUNCH ↑" : "GAME OVER", 146, 318, 17, "#fff");
  c.restore();
}

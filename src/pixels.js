// Draw on a small, integer grid. CSS scales the final bitmap with hard pixel edges.
export function tools(c) {
  function rect(color, x, y, w = 1, h = 1) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function line(color, ...points) {
    for (let i = 2; i < points.length; i += 2) {
      const [x, y, u, v] = points.slice(i - 2, i + 2);
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))));
      for (let j = 0; j <= n; j++) rect(color, x + ((u - x) * j) / n, y + ((v - y) * j) / n);
    }
  }
  function oval(color, x, y, rx, ry = rx) {
    for (let i = -ry; i <= ry; i++) {
      const w = Math.round(rx * Math.sqrt(1 - (i / ry) ** 2));
      rect(color, x - w, y + i, 2 * w + 1);
    }
  }
  function box(color, x, y, w, h, r = 1) {
    rect(color, x + r, y, w - 2 * r, h);
    rect(color, x, y + r, w, h - 2 * r);
    if (r > 1) rect(color, x + 1, y + 1, w - 2, h - 2);
  }
  return { rect, line, oval, box };
}

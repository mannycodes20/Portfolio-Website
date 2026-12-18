import { useLayoutEffect, useRef } from "react";
import { tools } from "./pixels";

// Seeded randomness keeps each blade of grass in place when the theme changes.
function landscape(canvas, kind) {
  const c = canvas.getContext("2d");
  let seed = 51;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { rect: r, oval: o, line: l } = tools(c);
  const night = kind === "Midnight",
    dusk = kind === "Apricot";
  const sky = night
    ? ["#0a1239", "#37367d", "#a35d99"]
    : dusk
      ? ["#765aba", "#fd867a", "#ffda92"]
      : ["#3978dd", "#71b6ff", "#c4ecff"];
  const grad = c.createLinearGradient(0, 0, 0, 222);
  sky.forEach((s, i) => grad.addColorStop(i / 2, s));
  r(grad, 0, 0, 640, 360);
  if (night) {
    for (let i = 0; i < 230; i++) r("#fffaca", 640 * rand(), 170 * rand());
    o("#fff5bc", 495, 45, 16);
    o("#1a1e50", 489, 40, 14);
  }
  const cloud = night
    ? ["#373365", "#514684", "#7f6499"]
    : dusk
      ? ["#bc688d", "#ffb485", "#ffe5ad"]
      : ["#8abdf6", "#c4e1ff", "#fffefd"];
  function bank(x, y, w, h) {
    const lumps = Array.from({ length: 42 }, () => {
      const a = rand() * 2 - 1,
        s = (1 - Math.abs(a) ** 1.4) * h;
      return [x + a * w, y - s * rand() * 0.64, Math.round(3 + rand() * s * 0.63)];
    });
    for (let layer = 2; layer >= 0; layer--) {
      for (const [u, v, s] of lumps) {
        const k = (2 - layer) * h * 0.13;
        const t = Math.min(s, Math.ceil(y - v));
        for (let j = -s; j <= t && v + j + k < y; j++) {
          const len = Math.round(Math.sqrt(s * s - j * j));
          r(cloud[layer], u - len, v + j + k, len * 2 + 1);
        }
      }
    }
    for (let j = 0; j < 12; j++)
      r(cloud[1], x - w + rand() * w * 1.8, y + rand() * 6, w * rand() * 0.5 + 2);
  }
  bank(15, 99, 132, 62);
  bank(118, 68, 53, 15);
  bank(585, 123, 155, 69);
  bank(448, 56, 43, 11);
  bank(242, 43, 38, 8);
  for (let j = 0; j < 10; j++) bank(j * 74, 181 + rand() * 18, 93, 25 + rand() * 30);
  // Distant headlands
  for (let j = 0; j < 3; j++) {
    let noise = 0;
    for (let x = 0; x < 640; x++) {
      noise = noise * 0.92 + rand() * 2 - 1;
      const y = 198 + j * 10 + Math.sin(x * 0.047 + j) * 5 + Math.sin(x * 0.011 + j * 2) * 13 + noise;
      r(["#83b4d4", "#568bb8", "#3e7198"][j], x, y, 1, 226 - y);
    }
  }
  const sea = c.createLinearGradient(0, 222, 0, 360);
  sea.addColorStop(0, "#498fcb");
  sea.addColorStop(0.48, "#5cc8da");
  sea.addColorStop(1, "#278898");
  r(sea, 0, 222, 640, 138);
  for (let j = 0; j < 2000; j++)
    r(["#c5fcff99", "#3676be66", "#94f1ff88"][j % 3], 640 * rand(), 222 + 138 * rand(), 1 + 8 * rand());
  for (let j = 0; j < 60; j++) {
    const x = 640 * rand(),
      y = 226 + 94 * rand();
    l("#fff", x - 2, y, x + 2, y);
    l("#fff", x, y - 1, x, y + 1);
  }
  // sailboats
  for (const [x, y, s] of [
    [95, 247, 13],
    [510, 237, 8],
    [476, 277, 18],
  ]) {
    r("#304475", x, y - s, 1, s);
    r("#364369", x - s * 0.53, y + 1, s, 2);
    for (let i = 1; i < s; i++) r("#fffbe2", x + 1, y - s + i, Math.ceil(i * 0.44));
    for (let i = 1; i < s - 3; i++)
      r("#fffbe2", x - 1 - Math.floor(i * 0.32), y - s + 3 + i, 1 + Math.floor(i * 0.32));
  }
  for (let j = 0; j < 3; j++) {
    const green = [
      ["#367e78", "#48977c", "#61ac80"],
      ["#24725d", "#459c56", "#91c955"],
      ["#155b51", "#29834c", "#68b938"],
    ][j];
    let noise = 0;
    const heights = [];
    for (let x = 0; x < 640; x++) {
      noise = noise * 0.9 + rand() * 1.5 - 0.75;
      const y = (heights[x] = Math.round(
        323 +
          j * 28 -
          (103 - j * 10) * Math.pow(Math.abs(x - 320) / 320, 2) +
          13 * Math.sin(x * 0.023 + 3 * j) +
          noise,
      ));
      r(green[0], x, y, 1, 160);
      r(green[1], x, y, 1, 15 + rand() * 16);
      r(green[2], x, y, 1, rand() * 6 + 4);
    }
    for (let i = 0; i < 10000; i++) {
      const x = Math.floor(rand() * 640),
        y = heights[x] + rand() * 48;
      if (y > 361) continue;
      const col = green[Math.floor(rand() * 3)];
      r(col, x, y, rand() * 4 + 1);
      r(col, x, y - 1);
      if (j > 0 && i % 20 === 0) {
        r("#204536", x, y - 3, 1, 4);
        const color = i % 60 ? "#fffdea" : "#ffc532";
        r(color, x - 1, y - 4, 3, 2);
        r(color, x, y - 5, 1, 4);
        r("#ff9829", x, y - 4);
      }
    }
  }
  if (night || dusk) r(night ? "#11094099" : "#c435583c", 0, 170, 640, 190);
  for (const [x, y, s] of [
    [119, 38, 4],
    [133, 33, 3],
    [144, 42, 2],
    [539, 132, 4],
    [528, 125, 2],
  ])
    l(night ? "#cccee7" : "#214669", x - s, y, x - 2, y + 1, x, y + 3, x + 2, y + 1, x + s, y);
}
export function Wallpaper({ kind }) {
  const ref = useRef();
  useLayoutEffect(() => landscape(ref.current, kind), [kind]);
  return <canvas aria-hidden="true" ref={ref} width="640" height="360" className="land" />;
}

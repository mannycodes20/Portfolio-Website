import React, { useLayoutEffect, useRef } from "react";
import { tools } from "./pixels";

// Original desktop illustration. Each group is a layer, painted back to front.
function draw(c) {
  const { rect: r, box: b, line: l, oval: o } = tools(c);
  const ink = "#242238",
    deep = "#645f71",
    taupe = "#a49b92",
    tan = "#c7bdb0",
    cream = "#eee6cf",
    white = "#fffbea";
  o("#40342f22", 78, 112, 66, 7);
  o("#40342f22", 79, 109, 67, 6);
  // trailing cables
  for (let i = 0; i < 2; i++) {
    l(ink, 47, 94 + i, 19, 95 + i, 13, 98 + i, 13, 102 + i, 17, 105 + i, 31, 105 + i);
    l(ink, 99, 97 + i, 117, 97 + i, 126, 101 + i, 126, 105 + i);
  }
  // feet and case
  b(ink, 37, 88, 75, 14, 3);
  r(deep, 39, 93, 70, 7);
  r(taupe, 39, 94, 55, 6);
  b(ink, 31, 12, 71, 85, 3);
  for (let x = 0; x < 20; x++) {
    const dy = Math.round(x * 0.36);
    r(ink, 98 + x, 12 + dy, 1, 85 - dy * 2);
    if (x < 18) r(x > 15 ? deep : x > 2 ? taupe : tan, 98 + x, 14 + dy, 1, 81 - dy * 2);
  }
  for (let i = 0; i < 7; i++) {
    r(deep, 101 + i * 2, 23 + Math.floor(i * 0.6), 1, 10);
    r(ink, 101 + i * 2, 23 + Math.floor(i * 0.6), 1, 8);
    r(deep, 101 + i * 2, 78 - Math.floor(i * 0.6), 1, 10);
  }
  b(ink, 30, 12, 70, 86, 3);
  b(white, 32, 14, 66, 82, 2);
  b(cream, 34, 16, 64, 80, 2);
  r(tan, 96, 16, 2, 78);
  r(tan, 34, 94, 62, 2);
  b(taupe, 37, 20, 56, 48, 3);
  b(white, 38, 21, 55, 48, 3);
  b(deep, 38, 21, 54, 46, 3);
  b(ink, 40, 23, 51, 43, 3);
  b("#203351", 42, 25, 47, 39, 3);
  b("#28496a", 43, 27, 45, 34, 3);
  for (let y = 29; y <= 60; y += 2) r("#33577b", 44, y, 43);
  l("#6994a8", 44, 38, 44, 31, 47, 28, 56, 28);
  l("#486e8e", 46, 36, 52, 30);
  // smiling CRT
  for (const x of [55, 73]) b("#aaf8ff", x, 36, 4, 8);
  for (let j = 0; j < 3; j++)
    l("#aaf8ff", 54, 49 + j, 58, 53 + j, 62, 54 + j, 69, 54 + j, 73, 53 + j, 77, 49 + j);
  r("#e2fbff", 55, 37, 2, 4);
  r("#e2fbff", 73, 37, 2, 4);
  b(taupe, 64, 76, 28, 5);
  r(ink, 65, 77, 26, 2);
  r(white, 65, 80, 26);
  r(ink, 86, 84, 5, 2);
  r("#4acf74", 87, 84, 3);
  ["#55a447", "#fac646", "#f98938", "#e45151", "#9761aa", "#479dda"].forEach((s, i) =>
    r(s, 38, 78 + i * 2, 8, i === 5 ? 1 : 2),
  );
  r(taupe, 50, 84, 9, 1);
  r(taupe, 50, 86, 6);
  // potted plant
  const leaf = (x, y, x2, y2, w) => {
    const n = Math.max(Math.abs(x2 - x), Math.abs(y2 - y));
    for (let k = 0; k < 2; k++)
      for (let j = 0; j <= n; j++) {
        const t = j / n,
          a = Math.round(w * Math.sin(t * Math.PI) ** 0.7) - k;
        if (a > 0) o(k ? (t > 0.6 ? "#91c34b" : "#489354") : ink, x + (x2 - x) * t, y + (y2 - y) * t, a);
      }
    l("#1e6147", x, y, x + (x2 - x) * 0.74, y + (y2 - y) * 0.74);
  };
  leaf(125, 79, 107, 49, 6);
  leaf(125, 78, 130, 38, 7);
  leaf(124, 78, 148, 52, 6);
  leaf(125, 79, 103, 67, 5);
  leaf(124, 78, 146, 70, 5);
  b(ink, 113, 79, 25, 21, 3);
  b("#b34e37", 115, 80, 21, 18, 2);
  r("#ef8852", 116, 84, 15, 13);
  r("#ffc17c", 117, 84, 3, 12);
  b(ink, 110, 75, 31, 9);
  r("#d96744", 112, 77, 27, 5);
  r("#ffb574", 112, 77, 23, 3);
  // keyboard and mouse
  for (let i = 0; i < 15; i++) {
    const x = 28 - Math.floor(i * 0.55);
    r(ink, x, 103 + i, 74, 4);
    r(i < 13 ? cream : taupe, x + 2, 104 + i, 70, 2);
  }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 13; j++) {
      if (i === 2 && j > 2 && j < 10) continue;
      const x = 30 - i * 2 + j * 5,
        y = 105 + i * 4;
      r(deep, x, y, i === 2 && j === 2 ? 38 : 4, 3);
      r(white, x, y, i === 2 && j === 2 ? 37 : 3, 1);
    }
  b(ink, 111, 104, 22, 14, 3);
  b(taupe, 113, 106, 18, 10, 2);
  b(cream, 113, 106, 16, 8, 2);
  r(deep, 115, 109, 13);
  r(taupe, 121, 106, 1, 3);
  // floating glints
  for (const [x, y, s] of [
    [16, 42, 7],
    [128, 19, 5],
    [12, 65, 3],
    [142, 34, 2],
    [24, 24, 2],
  ]) {
    for (let i = -s; i <= s; i++) {
      const w = Math.round(s * 0.5 * (1 - Math.abs(i) / s) ** 3);
      r("#db8427", x - w, y + i, 1 + 2 * w);
      if (w) r("#ffcf48", x - w + 1, y + i, 2 * w - 1);
    }
  }
}

export default function Mac() {
  const el = useRef();
  useLayoutEffect(() => draw(el.current.getContext("2d")), []);
  return (
    <canvas
      ref={el}
      width="156"
      height="130"
      className="mac"
      role="img"
      aria-label="A smiling vintage computer beside a potted plant"
    />
  );
}

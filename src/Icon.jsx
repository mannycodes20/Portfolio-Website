import { useRef, useLayoutEffect } from "react";
import { tools } from "./pixels";

function draw(c, id) {
  const { rect: r, box: b, line: l, oval: o } = tools(c);
  const k = "#191b30",
    w = "#fffeeb",
    blue = "#3586eb",
    aqua = "#86dfff",
    grey = "#848699",
    red = "#f45448",
    yellow = "#ffbc32";
  c.clearRect(0, 0, 32, 32);
  function panel(x, y, width, height, fill, rad = 1) {
    b(k, x, y, width, height, rad + 1);
    b(fill, x + 1, y + 1, width - 2, height - 2, rad);
  }
  function folder() {
    panel(2, 5, 14, 12, "#ffa12a");
    panel(2, 8, 28, 19, "#e98525");
    r("#ffdf67", 4, 6, 10, 2);
    r(w, 5, 10, 22, 6);
    r("#c19c75", 7, 11, 18);
    panel(1, 12, 30, 16, yellow);
    r("#fff5a3", 3, 13, 26, 2);
    r("#ffda52", 3, 15, 25, 10);
    r("#d78129", 3, 26, 26);
  }
  switch (id) {
    case "finder":
      panel(3, 2, 26, 28, blue, 3);
      b(aqua, 4, 3, 24, 24, 2);
      for (let i = 0; i < 25; i++)
        r(
          w,
          18 - Math.min(4, Math.floor(i / 3)) + (i > 12 ? 5 : 0),
          4 + i,
          8 + Math.min(4, Math.floor(i / 3)) - (i > 12 ? 5 : 0),
        );
      l(k, 18, 3, 14, 16, 19, 16, 20, 28);
      r(k, 9, 9, 2, 5);
      r(k, 22, 9, 2, 5);
      l(k, 8, 19, 12, 22, 18, 23, 24, 20);
      break;
    case "blender":
      // Isometric cube with a sunlit top face and a blue inset.
      for (let x = 0; x < 26; x++) {
        const rise = Math.floor(Math.min(x, 25 - x) / 2);
        r(k, 3 + x, 8 - rise, 1, 16 + rise * 2);
        if (x === 0 || x === 25) continue;
        r("#ffe584", 3 + x, 9 - rise, 1, 2 * rise);
        r(x < 13 ? "#ff962f" : "#ce5429", 3 + x, 10 + rise, 1, 13);
      }
      r(k, 15, 15, 1, 14);
      l(w, 5, 8, 15, 3, 25, 8);
      o(k, 10, 17, 4, 5);
      o(aqua, 10, 17, 3, 4);
      o(blue, 10, 18, 2, 3);
      r(w, 9, 14, 2, 2);
      l(k, 19, 20, 25, 17);
      l(k, 19, 23, 25, 20);
      break;
    case "projects":
      folder();
      break;
    case "edits":
      panel(7, 1, 18, 30, "#8e8caa", 3);
      b(k, 9, 3, 14, 26, 2);
      for (let i = 0; i < 23; i++)
        r(i < 5 ? "#6355e6" : i < 10 ? "#aa62eb" : i < 15 ? "#eb74b1" : "#ff9986", 10, 4 + i, 12);
      r(k, 13, 4, 6);
      r(w, 13, 26, 6);
      for (let i = -4; i <= 4; i++) r(w, 14, 15 + i, 7 - Math.abs(i) * 1.5);
      break;
    case "about":
      panel(3, 2, 26, 28, "#f9e0af");
      r(w, 5, 3, 22, 25);
      r("#86cdff", 6, 5, 20, 20);
      o(k, 16, 24, 8, 6);
      o("#5554bb", 16, 24, 7, 5);
      r(w, 5, 25, 22, 4);
      r(k, 5, 29, 22);
      o(k, 16, 13, 6, 7);
      o("#ab6345", 16, 14, 5, 5);
      o("#262233", 16, 10, 5, 3);
      r(k, 13, 14, 1, 2);
      r(k, 18, 14, 1, 2);
      r(w, 15, 17, 3);
      break;
    case "writing":
    case "compose":
      panel(4, 3, 22, 27, "#cf4739");
      r("#ff7661", 6, 4, 18, 21);
      r(w, 6, 25, 18, 3);
      r(k, 6, 24, 19);
      r("#982843", 8, 4, 1, 20);
      r(w, 11, 7, 11, 7);
      r(k, 12, 9, 9);
      r(grey, 12, 11, 6);
      for (let i = 0; i < 13; i++) {
        r(k, 26 - i, 9 + i, 6, 4);
        r(i < 3 ? red : yellow, 27 - i, 10 + i, 4, 2);
      }
      l(k, 14, 22, 12, 26, 17, 24);
      r(w, 15, 23, 2);
      break;
    case "arcade":
      panel(2, 18, 28, 11, grey);
      r(w, 4, 19, 24, 5);
      r(k, 3, 24, 26);
      r("#474260", 5, 26, 21);
      r(k, 10, 11, 5, 10);
      r(grey, 11, 12, 3, 8);
      r(w, 11, 12, 1, 8);
      o(k, 12, 9, 7);
      o("#aa2341", 12, 9, 6);
      o(red, 11, 8, 5);
      r(w, 9, 5, 3, 2);
      panel(20, 16, 7, 5, red);
      r("#ffbb79", 22, 17, 3);
      break;
    case "contact":
      panel(1, 6, 30, 21, "#f8efd1");
      r(w, 3, 7, 26, 13);
      for (let i = 0; i < 6; i++) {
        r(i % 2 ? red : blue, 3 + 4 * i, 7, 3, 2);
        r(i % 2 ? blue : red, 4 + 4 * i, 24, 3, 2);
      }
      l(k, 2, 24, 12, 15, 19, 15, 29, 24);
      l(k, 2, 9, 16, 18, 29, 9);
      o("#ae273e", 16, 18, 4);
      o(red, 16, 17, 3);
      r(w, 15, 16, 2);
      break;
    case "settings":
      panel(2, 2, 28, 28, grey, 3);
      b("#d8dce0", 3, 3, 26, 23, 2);
      [11, 20, 14].forEach((y, i) => {
        const x = 8 + 8 * i;
        r(k, x, 6, 2, 20);
        panel(x - 3, y - 2, 8, 6, i === 1 ? blue : w);
      });
      break;
    case "disk":
      panel(3, 3, 26, 26, grey);
      r("#e1deda", 4, 5, 24, 16);
      r(w, 5, 4, 22, 2);
      r(k, 4, 21, 24);
      r(k, 6, 24, 15, 2);
      r("#73ff6c", 24, 24, 2, 2);
      o(grey, 16, 13, 7, 6);
      o("#b9bbc6", 16, 13, 6, 5);
      o(w, 16, 13, 2);
      break;
    case "terminal":
      panel(2, 4, 28, 24, grey);
      r(k, 4, 6, 24, 19);
      l("#7fff8a", 7, 10, 12, 15, 7, 20);
      r("#7fff8a", 14, 19, 8, 2);
      break;
    case "search":
      l(k, 18, 18, 28, 29);
      for (let i = 0; i < 10; i++) {
        r(k, 17 + i, 18 + i, 6, 4);
        r("#c2723f", 18 + i, 19 + i, 4, 2);
      }
      o(k, 12, 12, 11);
      o(blue, 12, 12, 10);
      o(aqua, 12, 12, 8);
      l(w, 6, 12, 8, 8, 12, 6);
      break;
    default:
      panel(5, 2, 22, 28, "#cec6ae");
      r(w, 7, 3, 18, 23);
      panel(8, 5, 16, 13, aqua);
      r(k, 12, 9, 1, 3);
      r(k, 19, 9, 1, 3);
      l(k, 12, 13, 15, 15, 19, 13);
      r(k, 17, 21, 7);
      r(red, 8, 21, 3, 3);
  }
}
export default function Icon({ id }) {
  const el = useRef();
  useLayoutEffect(() => draw(el.current.getContext("2d"), id), [id]);
  return <canvas className="pixel" width="32" height="32" ref={el} aria-hidden="true" />;
}

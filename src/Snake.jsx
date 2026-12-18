import { useState, useRef, useEffect } from "react";
import { size, directions, newRound, advance } from "./snake.js";
import { beep } from "./sound";

export default function Snake({ hidden }) {
  const [round, update] = useState(newRound);
  const pending = useRef(null);
  const { phase, body, food, delta } = round;
  function turn(dir) {
    if (!pending.current && dir !== -delta) pending.current = dir;
  }
  function toggle() {
    pending.current = null;
    const current = ["Paused", "Playing", "Ready"].includes(phase) ? round : newRound();
    update({ ...current, phase: phase === "Playing" ? "Paused" : "Playing" });
  }
  useEffect(() => {
    if (hidden || phase !== "Playing") return;
    const onKey = (e) => {
      if (Object.hasOwn(directions, e.code)) {
        e.preventDefault();
        turn(directions[e.code]);
      }
    };
    const stop = () => update({ ...round, phase: "Paused" });
    window.addEventListener("keydown", onKey);
    window.addEventListener("blur", stop);
    const id = setTimeout(
      () => {
        const next = advance(round, pending.current);
        pending.current = null;
        if (next.body.length > body.length) beep(580, 0.18, 1030);
        if (next.phase === "Game over") beep(340, 0.28, 70);
        update(next);
      },
      Math.max(92, 222 - 5 * (body.length - 3)),
    );
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("blur", stop);
    };
  }, [hidden, round]);
  return (
    <div className="snake">
      <p>
        My first game was Snake in C++. This is a new browser version.{" "}
        <a href="#post-my-first-pc">Read the story</a>
      </p>
      <div className="score">
        {phase} · Score {body.length - 3}
      </div>
      <div
        className="lcd"
        role="img"
        aria-label="Snake board. Collect the red squares and avoid walls and your tail."
        style={{ gridTemplateColumns: "repeat(" + size + ",1fr)" }}
      >
        {Array.from({ length: size * size }, (_, i) => (
          <i key={i} className={i === food ? "fruit" : body.includes(i) ? "segment" : ""} />
        ))}
      </div>
      <div className="buttons">
        {Object.entries(directions).map(([key, d], i) => (
          <button className="btn" key={key} aria-label={key.slice(5)} onClick={() => turn(d)}>
            {["←", "→", "↑", "↓"][i]}
          </button>
        ))}
      </div>
      <button className="btn primary" onClick={toggle}>
        {phase === "Playing"
          ? "Pause"
          : phase === "Paused"
            ? "Resume"
            : phase === "Ready"
              ? "Start Snake"
              : "Play again"}
      </button>
      <p>Use the arrow keys or tap the arrows to collect the red squares.</p>
    </div>
  );
}

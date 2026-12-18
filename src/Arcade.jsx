import Snake from "./Snake.jsx";
import { useState, useEffect, useRef } from "react";
import { beep } from "./sound";
import { store } from "./hooks";
import { table, launch, paint, step } from "./pinball";
import Icon from "./Icon";

function Pinball({ hidden }) {
  const canvas = useRef(),
    t = useRef(table()),
    held = useRef([false, false]);
  const [stats, set] = useState({ score: 0, balls: 3, live: false, best: store.get("pinball-best", 0) });
  const [paused, pause] = useState(false);
  function start() {
    if (t.current.live || hidden || paused) return;
    launch(t.current);
    beep(180, 0.22, 870);
  }
  useEffect(() => {
    if (hidden || paused) return;
    const state = t.current,
      ctx = canvas.current.getContext("2d");
    let frame,
      last = performance.now(),
      leftover = 0,
      prev = "",
      best = store.get("pinball-best", 0);
    function tick(now) {
      leftover += Math.min(0.05, (now - last) / 1000);
      last = now;
      while (leftover >= 1 / 240) {
        step(state, held.current, 1 / 240, beep);
        leftover -= 1 / 240;
      }
      paint(ctx, state);
      const { score, balls, live } = state;
      const key = [score, balls, live].join();
      if (prev !== key) {
        if (score > best) {
          best = score;
          store.set("pinball-best", best);
        }
        set({ score, balls, best, live });
        prev = key;
      }
      frame = requestAnimationFrame(tick);
    }
    function key(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const down = e.type === "keydown";
      if (e.code === "Space" && e.target.closest("button") && e.target.closest(".machine") === null)
        return;
      if (["ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
      if (e.code === "Space" && down && !e.repeat) start();
      if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
        held.current[Number(e.code === "ArrowRight")] = down;
        if (down && !e.repeat) beep(260, 0.06, 430);
      }
    }
    const blur = () => {
      held.current = [false, false];
      if (state.live) pause(true);
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener("keydown", key);
    window.addEventListener("keyup", key);
    window.addEventListener("blur", blur);
    return () => {
      cancelAnimationFrame(frame);
      held.current = [false, false];
      window.removeEventListener("keydown", key);
      window.removeEventListener("keyup", key);
      window.removeEventListener("blur", blur);
    };
  }, [paused, hidden]);
  function paddle(i) {
    return (
      <button
        className="btn"
        aria-label={i ? "Right flipper" : "Left flipper"}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          held.current[i] = true;
        }}
        onLostPointerCapture={() => (held.current[i] = false)}
        onKeyDown={(e) => {
          if (e.key === "Enter") held.current[i] = true;
        }}
        onKeyUp={() => (held.current[i] = false)}
      >
        {i ? "Right →" : "← Left"}
      </button>
    );
  }
  return (
    <div className="machine">
      <div className="score">
        <span>Score {stats.score}</span>
        <span>Balls {stats.balls}</span>
        <span>Best {stats.best}</span>
      </div>
      <canvas width="640" height="940" ref={canvas} aria-label="Orbit pinball table" />
      <div className="buttons">
        {paddle(0)}
        <button className="btn primary" onClick={stats.live ? () => pause(!paused) : start}>
          {!stats.balls ? "Play again" : stats.live ? (paused ? "Resume" : "Pause") : "Launch"}
        </button>
        {paddle(1)}
      </div>
      <p>Space to launch · Arrow keys or touch to flip</p>
    </div>
  );
}
function shuffle() {
  const pack = ["projects", "writing", "edits", "contact", "arcade", "finder", "about", "terminal"];
  const cards = pack.concat(pack);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function Pairs() {
  const [cards, deal] = useState(shuffle),
    [open, flip] = useState([]),
    [done, match] = useState([]),
    [moves, move] = useState(0);
  useEffect(() => {
    if (open.length !== 2) return;
    const same = cards[open[0]] === cards[open[1]];
    const timer = setTimeout(
      () => {
        if (same) {
          match((prev) => prev.concat(open));
          beep(440, 0.19, 880);
        }
        flip([]);
      },
      same ? 240 : 850,
    );
    return () => clearTimeout(timer);
  }, [open, cards]);
  return (
    <div className="pairs">
      <p aria-live="polite">
        {done.length === 16 ? "You found all eight pairs!" : "Find the matching icons."} · {moves}{" "}
        {moves === 1 ? "turn" : "turns"}
      </p>
      <div>
        {cards.map((id, i) => {
          const on = done.includes(i) || open.includes(i);
          return (
            <button
              key={i}
              aria-label={on ? id : "Card " + (i + 1)}
              disabled={on || open.length === 2}
              onClick={() => {
                if (open.length) move(moves + 1);
                flip([...open, i]);
              }}
            >
              {on ? <Icon id={id} /> : "?"}
            </button>
          );
        })}
      </div>
      <button
        className="btn"
        onClick={() => {
          flip([]);
          move(0);
          match([]);
          deal(shuffle());
        }}
      >
        New game
      </button>
    </div>
  );
}
export default function Arcade({ hidden, initial = "Pinball" }) {
  const [game, pick] = useState(initial);
  return (
    <div className="games">
      <div className="buttons">
        {["Pinball", "Snake", "Memory"].map((g) => (
          <button key={g} aria-pressed={game === g} onClick={() => pick(g)}>
            {g}
          </button>
        ))}
      </div>
      {game === "Pinball" ? (
        <Pinball hidden={hidden} />
      ) : game === "Snake" ? (
        <Snake hidden={hidden} />
      ) : (
        <Pairs />
      )}
    </div>
  );
}

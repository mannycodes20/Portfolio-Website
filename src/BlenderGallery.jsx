import { useState } from "react";
import { RENDERS } from "./data";
import { reduceMotion } from "./lib";

export default function BlenderGallery({ hidden }) {
  const [index, select] = useState(0);
  const current = RENDERS[index];
  const move = (by) => select((i) => (i + by + RENDERS.length) % RENDERS.length);

  return (
    <section
      className="reel"
      aria-label="Blender renders"
      onKeyDown={(event) => {
        if (event.target.tagName === "VIDEO") return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="reel-head">
        <a href="#edits">
          <i className="ti ti-device-mobile" /> My edits
        </a>
        <span>rutovfx</span>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(RENDERS.length).padStart(2, "0")}
        </span>
      </div>
      <div className="viewer">
        {current.still ? (
          <a href={current.src} target="_blank" rel="noopener" aria-label="Open full-size still">
            <img alt="Two engraved pistols crossed against a black background" src={current.src} />
          </a>
        ) : (
          !hidden && (
            <video
              key={current.src}
              aria-label={current.title}
              controls
              autoPlay={!reduceMotion}
              muted
              playsInline
              loop
              src={current.src}
              poster={current.poster}
            />
          )
        )}
      </div>
      <div className="reel-controls">
        <button aria-label="Previous render" onClick={() => move(-1)}>
          <i className="ti ti-chevron-left" />
        </button>
        <div aria-live="polite">
          <strong>{current.title}</strong>
          <small>{current.still ? "Still image · PNG" : "Silent loop · MP4"}</small>
        </div>
        <button aria-label="Next render" onClick={() => move(1)}>
          <i className="ti ti-chevron-right" />
        </button>
      </div>
      <div className="reel-strip">
        {RENDERS.map((shot, i) => (
          <button key={shot.src} onClick={() => select(i)} aria-pressed={i === index}>
            <img src={shot.poster} alt="" />
            <span>{shot.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

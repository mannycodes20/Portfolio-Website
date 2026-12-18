import { useEffect, useRef, useState } from "react";
import { store } from "../hooks.js";
import { PROFILE } from "../data.js";
import { CLIPS, gradient, join, reduceMotion } from "../lib.js";
import { Icon } from "./bits.jsx";

const FALLBACK_MS = 4500; // how long a clip without a video stays on the phone

const clock = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: false });

/* The app-style interface drawn on top of the phone screen:
   status bar, tabs, side buttons, caption, progress line and bottom bar. */
function ScreenUI({ edit: e, barRef }) {
  const [time, setTime] = useState(clock);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  // A tall TikTok/Shorts player brings its own buttons, so ours step aside
  const tallEmbed = e.embed && e.embedKind.includes("tall");

  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 15000);
    return () => clearInterval(id);
  }, []);
  // reset the buttons for each new clip
  useEffect(() => {
    setLiked(store.get("liked:" + e.url, false));
    setSaved(store.get("saved:" + e.url, false));
    setCopied(false);
  }, [e]);

  const share = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    };
    const url = new URL(e.url, document.baseURI).href;
    if (navigator.clipboard)
      navigator.clipboard.writeText(url).then(done, () => window.prompt("Copy link", url));
    else window.prompt("Copy link", url);
  };

  return (
    <div className={`screen-ui${tallEmbed ? " tall-embed" : ""}`}>
      <div className="status-bar">
        <span>{time}</span>
        <span className="island" />
        <span className="status-icons">
          <Icon name="antenna-bars-5" />
          <Icon name="wifi" />
          <Icon name="battery-3" />
        </span>
      </div>

      {!tallEmbed && (
        <>
          <div className="screen-tabs">
            <Icon name="sparkles" />
            <span className="tabs">
              <b>Latest</b>
              <a
                href="#edits"
                onClick={(ev) => {
                  ev.preventDefault();
                  document.getElementById("gallery")?.scrollIntoView({ block: "nearest" });
                }}
              >
                All edits
              </a>
            </span>
            <a
              href="#edits"
              onClick={(ev) => {
                ev.preventDefault();
                document.getElementById("gallery")?.scrollIntoView({ block: "nearest" });
              }}
              aria-label="All edits"
            >
              <Icon name="adjustments-horizontal" />
            </a>
          </div>

          <div className="screen-rail">
            <button
              type="button"
              aria-label="Like"
              aria-pressed={liked}
              onClick={() => {
                store.set("liked:" + e.url, !liked);
                setLiked(!liked);
              }}
            >
              <Icon name={liked ? "heart-filled" : "heart"} />
              <span>{liked ? "liked" : "like"}</span>
            </button>
            {e.platform !== "Portfolio" && (
              <a href={e.url} target="_blank" rel="noopener" aria-label={`Comment on ${e.platform}`}>
                <Icon name="message-circle" />
                <span>chat</span>
              </a>
            )}
            <button
              type="button"
              aria-label="Save"
              aria-pressed={saved}
              onClick={() => {
                store.set("saved:" + e.url, !saved);
                setSaved(!saved);
              }}
            >
              <Icon name={saved ? "bookmark-filled" : "bookmark"} />
              <span>save</span>
            </button>
            <button type="button" aria-label="Copy link" onClick={share}>
              <Icon name={copied ? "check" : "link"} />
              <span>{copied ? "copied" : "share"}</span>
            </button>
          </div>

          <a className="screen-caption" href={e.url} target="_blank" rel="noopener">
            <b>{PROFILE.handle}</b>
            <span className="cap-meta">{join(e.platform, e.views)}</span>
            <span className="cap-title">{e.title}</span>
            <span className="watch">
              {e.platform === "Portfolio" ? "Open video" : "Watch on " + e.platform}{" "}
              <Icon name="arrow-up-right" />
            </span>
          </a>

          {!e.embed && (
            <div className="screen-progress">
              <i ref={barRef} />
            </div>
          )}
        </>
      )}

      <nav className="screen-nav" aria-label="Phone menu">
        <a href="#home" aria-label="Home">
          <Icon name="home" />
        </a>
        <span className="on" aria-hidden="true">
          <Icon name="player-play" />
        </span>
        <a href="#about" className="mini-logo" aria-label="About me">
          em.
        </a>
        <a href="#projects" aria-label="Projects">
          <Icon name="code" />
        </a>
        {PROFILE.tiktok && (
          <a href={PROFILE.tiktok} target="_blank" rel="noopener" aria-label="TikTok">
            <Icon name="brand-tiktok" />
          </a>
        )}
      </nav>
      <div className="home-bar" />
    </div>
  );
}

/* The 3D ring of cards and the phone in the middle */
export default function Stage({ onClip, paused, choice, listening = false, onResume }) {
  const ringRef = useRef(null);
  const screenRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const hover = useRef(false);
  const clipRef = useRef(0);
  const clipStart = useRef(0);
  const swiped = useRef(false);
  const startY = useRef(null);
  const [clip, setClip] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const targetRot = useRef(0);
  const [mute, setMute] = useState(() => store.get("edit-muted", false));
  const [playing, play] = useState(true);
  useEffect(() => {
    if (choice) setClip(choice.i);
  }, [choice]);

  const n = CLIPS.length;
  const step = 360 / n;
  const go = (s) => setClip((c) => (c + s + n) % n);
  const e = CLIPS[clip % n];

  // New clip: turn the ring so this clip's card sits behind the phone (shortest way round),
  // load its video (if any) and tell the background to match
  useEffect(() => {
    let d = clip - clipRef.current;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    targetRot.current -= d * step;
    clipRef.current = clip;
    clipStart.current = performance.now();
    const v = videoRef.current;
    if (e.video) {
      v.poster = e.poster || "";
      v.src = e.video;
    } else {
      v.removeAttribute("src");
      v.load();
    }
    onClip(e);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clip]);

  // Try the original soundtrack first. A fresh tab may require a tap for audio.
  useEffect(() => {
    const video = videoRef.current;
    if (!e.video) return;
    let current = true;
    video.muted = mute;
    if (paused || !playing || listening) video.pause();
    else
      video.play().catch((error) => {
        if (!current || error.name === "AbortError") return;
        if (error.name === "NotAllowedError" && !mute) setMute(true);
        else play(false);
      });
    return () => {
      current = false;
    };
  }, [clip, paused, playing, listening, mute, e.video]);

  function toggleMute() {
    const next = !mute;
    videoRef.current.muted = next;
    setMute(next);
    store.set("edit-muted", next);
    if (!next) {
      play(true);
      onResume?.();
    }
  }

  // One animation loop: turns the ring (the queue) and moves the clip progress line
  useEffect(() => {
    if (paused) return;
    const cards = [...ringRef.current.children];
    // Each poster needs a little less than its share of the circumference.
    const ring = ringRef.current;
    const size = () => {
      const radius = Math.min(365, ring.parentElement.clientWidth * 0.4);
      ring.style.setProperty("--card-width", Math.min(250, ((2 * Math.PI * radius) / n) * 0.92) + "px");
      return radius;
    };
    let radius = size();
    const observer = new ResizeObserver(() => {
      radius = size();
    });
    observer.observe(ring.parentElement);
    let rot = 0;
    let raf;
    const tick = (now) => {
      if (!document.hidden) {
        // glide towards the current clip; a gentle sway keeps it alive while idle
        rot += (targetRot.current - rot) * (reduceMotion ? 1 : 0.07);
        const sway = hover.current || reduceMotion ? 0 : Math.sin(now / 2200) * 5;

        cards.forEach((card, k) => {
          const angle = k * (360 / cards.length) + rot + sway;
          const facing = Math.cos((angle * Math.PI) / 180); // 1 = front, -1 = back
          card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
          card.style.opacity = (0.22 + (0.78 * (facing + 1)) / 2).toFixed(2);
        });

        const cur = CLIPS[clipRef.current];
        const v = videoRef.current;
        // TikTok/YouTube players don't tell us their length, so those stay until you press next
        const p = cur.embed
          ? 0
          : cur.video && v.duration
            ? v.currentTime / v.duration
            : (now - clipStart.current) / FALLBACK_MS;
        if (barRef.current) barRef.current.style.width = Math.min(100, p * 100).toFixed(1) + "%";
        if (!cur.video && !cur.embed && p >= 1 && !reduceMotion) {
          clipStart.current = now;
          setClip((c) => (c + 1) % CLIPS.length);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [paused]);

  // Scroll wheel on the screen changes clip (needs passive:false to stop the page scrolling)
  useEffect(() => {
    const screen = screenRef.current;
    let lock = false;
    const onWheel = (ev) => {
      ev.preventDefault();
      if (lock) return;
      lock = true;
      go(ev.deltaY > 0 ? 1 : -1);
      setTimeout(() => (lock = false), 500);
    };
    screen.addEventListener("wheel", onWheel, { passive: false });
    return () => screen.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swipe / drag up or down on the screen
  const onPointerDown = (ev) => {
    startY.current = ev.clientY;
    swiped.current = false;
  };
  const onPointerUp = (ev) => {
    if (startY.current === null) return;
    const dy = startY.current - ev.clientY;
    if (Math.abs(dy) > 30) {
      swiped.current = true;
      go(dy > 0 ? 1 : -1);
    }
    startY.current = null;
  };
  // A swipe shouldn't also count as a tap on the "Watch" link
  const onClickCapture = (ev) => {
    if (swiped.current) {
      ev.preventDefault();
      swiped.current = false;
    }
  };

  return (
    <section
      className="stage a-rise"
      style={{ "--d": ".2s" }}
      data-reveal
      aria-label="Latest edits"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
    >
      <div className="ring" ref={ringRef} aria-hidden="true">
        {/* One card per clip in the queue. The current one sits behind the phone,
            what's coming up lines up to the right. Click a card to jump to it. */}
        {CLIPS.map((c, k) => {
          const state = k === clip ? "now" : k === (clip + 1) % n ? "next" : "";
          return (
            <button
              key={k}
              type="button"
              tabIndex={-1}
              className={`ring-card${state ? " " + state : ""}${c.poster ? " has-poster" : ""}`}
              style={{ backgroundImage: c.poster ? `url("${c.poster}")` : gradient(c.colors) }}
              onClick={() => setClip(k)}
            >
              {/* just the picture; the title appears on hover */}
              {c.poster && <span className="rc-title">{c.title}</span>}
            </button>
          );
        })}
      </div>

      <div className="phone-wrap">
        <div className={`phone${flipped ? " flipped" : ""}`}>
          <div className="phone-face phone-front">
            <span className="side-btn" style={{ left: -3, top: 92, height: 24 }} />
            <span className="side-btn" style={{ left: -3, top: 132, height: 44 }} />
            <span className="side-btn" style={{ left: -3, top: 184, height: 44 }} />
            <span className="side-btn" style={{ right: -3, top: 146, height: 62 }} />
            <span className="side-btn" style={{ right: -3, top: 290, height: 36 }} />
            <div className="phone-bezel">
              <div
                className="phone-screen"
                ref={screenRef}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onClickCapture={onClickCapture}
                onDragStart={(ev) => ev.preventDefault()}
              >
                {/* Placeholder: a 16:9 "video" in the middle of the screen until real edits are added */}
                {!e.video && !e.embed && (
                  <div className="screen-fallback" style={{ backgroundImage: gradient(e.colors) }} />
                )}
                <video
                  ref={videoRef}
                  muted={mute}
                  playsInline
                  preload="metadata"
                  style={{ opacity: e.video ? 1 : 0 }}
                  onEnded={() => go(1)}
                />
                {e.embed && (
                  <iframe
                    key={e.embed}
                    className={`phone-embed ${e.embedKind}`}
                    src={e.embed}
                    title={e.title || `${e.platform} video`}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    loading="lazy"
                  />
                )}
                <ScreenUI edit={e} barRef={barRef} />
              </div>
            </div>
          </div>
          <div className="phone-face phone-back" aria-hidden="true">
            <div className="plateau">
              <div className="lens" />
              <span style={{ flex: 1 }} />
              <div className="mic" />
              <div className="flash" />
            </div>
          </div>
        </div>
        <div className="phone-controls">
          <button
            className="phone-flip"
            aria-label={playing && !listening ? "Pause edit" : "Play edit"}
            onClick={() => {
              play(listening || !playing);
              onResume?.();
            }}
          >
            <Icon name={playing && !listening ? "player-pause" : "player-play"} />
          </button>
          <button
            className="phone-flip"
            aria-label={mute ? "Unmute edit" : "Mute edit"}
            onClick={toggleMute}
          >
            <Icon name={mute ? "volume-off" : "volume"} />
            {mute ? "Unmute" : "Mute"}
          </button>
          <button className="phone-flip" type="button" aria-label="Previous edit" onClick={() => go(-1)}>
            <Icon name="chevron-up" />
          </button>
          <button className="phone-flip" type="button" onClick={() => setFlipped((f) => !f)}>
            <Icon name="rotate-360" />
            Flip
          </button>
          <button className="phone-flip" type="button" aria-label="Next edit" onClick={() => go(1)}>
            <Icon name="chevron-down" />
          </button>
        </div>
      </div>
    </section>
  );
}

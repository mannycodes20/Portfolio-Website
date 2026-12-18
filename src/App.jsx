import { Logo } from "./components/Header";
import { reduceMotion } from "./lib";
import BlenderGallery from "./BlenderGallery";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import { store, useHash } from "./hooks";
import { PROFILE, PROJECTS, POSTS } from "./data";
import Icon from "./Icon";
import { Wallpaper } from "./Wallpaper";
import { beep } from "./sound";
import { Welcome, Projects, Project, About, Mail, Terminal, Credits, Mirror } from "./Portfolio";
import { Journal, Editor, Post } from "./Journal";
import GitHubActivity from "./components/GitHubActivity";
import TechNews from "./components/TechNews";
import Arcade from "./Arcade";

const apps = {
  blender: "Blender renders",
  activity: "GitHub Activity",
  news: "Tech News",
  home: "Welcome",
  projects: "Projects",
  about: "About Me",
  edits: "iPhone Mirroring",
  writing: "Journal",
  arcade: "Arcade",
  snake: "Snake",
  contact: "Mail",
  terminal: "Terminal",
  settings: "Settings",
  finder: "Finder",
  compose: "Write a story",
  credits: "Credits",
  help: "Help",
  desktop: "Desktop",
  search: "Search",
};
const dock = [
  "finder",
  "home",
  "projects",
  "edits",
  "writing",
  "arcade",
  "terminal",
  "contact",
  "settings",
];
const shortcuts = ["projects", "about", "edits", "writing", "arcade"];
const label = (id) => (id === "edits" ? "My iPhone" : apps[id]);
const landscapes = ["Coast", "Apricot", "Midnight"];
const train = "Last Passenger";
const walls = [train, ...landscapes, "Graphite", "Blue linen"];
function Background({ kind, animate = false }) {
  if (kind === train)
    return animate ? (
      <video
        className="train"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        poster="assets/blender/passenger-wall.jpg"
        src="assets/blender/passenger.mp4"
      />
    ) : (
      <img className="train" src="assets/blender/passenger-wall.jpg" alt="" />
    );
  return landscapes.includes(kind) ? (
    <Wallpaper kind={kind} />
  ) : (
    <div className={kind === "Graphite" ? "graphite" : "linen"} />
  );
}
function Settings({ dark, sound, wall, motion, change }) {
  return (
    <article>
      <h1>Settings</h1>
      {["dark", "sound"].map((k, i) => (
        <label key={k} className="option">
          {i ? "Sound effects" : "Dark mode"}
          <input
            type="checkbox"
            checked={i ? sound : dark}
            onChange={(e) => change(k, e.target.checked)}
          />
        </label>
      ))}
      <h2>Wallpaper</h2>
      <div className="walls">
        {walls.map((w) => (
          <button key={w} aria-pressed={wall === w} onClick={() => change("wall", w)}>
            <Background kind={w} />
            {w}
          </button>
        ))}
      </div>
      {wall === train && (
        <label className="option">
          Animate train wallpaper
          <input type="checkbox" checked={motion} onChange={(e) => change("motion", e.target.checked)} />
        </label>
      )}
      <p>These choices stay in this browser.</p>
    </article>
  );
}
function Clock() {
  const [time, set] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => set(new Date()), 10000);
    return () => clearInterval(t);
  }, []);
  return (
    <time>
      <span>
        {time.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}{" "}
      </span>
      {time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
    </time>
  );
}
function Shortcut({ id, title = label(id), icon = id, to = id }) {
  return (
    <a href={"#" + to} className="shortcut">
      <Icon id={icon} />
      <span>{title}</span>
    </a>
  );
}
function Finder({ search }) {
  const [filter, set] = useState("All files"),
    [query, type] = useState("");
  const sections = {
    Applications: [
      "home",
      "edits",
      "blender",
      "arcade",
      "snake",
      "terminal",
      "settings",
      "contact",
      "activity",
      "news",
    ],
    Documents: ["projects", "about", "writing", "compose", "credits", "help"],
    Projects: PROJECTS.map((p) => "project-" + p.slug),
    Stories: POSTS.map((p) => "post-" + p.slug),
  };
  return (
    <div className="finder">
      <aside>
        {["All files", ...Object.keys(sections)].map((t) => (
          <button key={t} aria-pressed={filter === t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
      </aside>
      <div className="files">
        <input
          type="search"
          aria-label="Search files"
          placeholder="Search this Mac"
          value={query}
          autoFocus={search}
          onChange={(e) => type(e.target.value)}
        />
        {Object.entries(sections).map(([s, ids]) => {
          if (filter !== "All files" && filter !== s) return null;
          const matches = ids
            .map((id) => ({
              id,
              title: label(id) || [...PROJECTS, ...POSTS].find((p) => id.endsWith("-" + p.slug))?.title,
            }))
            .filter((x) => x.title.toLowerCase().includes(query.trim().toLowerCase()));
          return (
            <section key={s}>
              <h3>{s}</h3>
              <div>
                {matches.length
                  ? matches.map((x) => (
                      <Shortcut
                        {...x}
                        key={x.id}
                        icon={apps[x.id] ? x.id : s === "Projects" ? "projects" : "writing"}
                      />
                    ))
                  : "No matches"}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
function Help() {
  return (
    <article>
      <h1>Desktop shortcuts</h1>
      <p>
        Open a file with a single click. Drag its title bar to move it, or double-click the title to fill
        the desktop.
      </p>
      <p>
        Red closes the current window. Yellow tucks it away in the Dock. Green switches size. Press
        Escape to dismiss a menu or show the desktop.
      </p>
      <p>
        Open Finder to browse everything. Try the Terminal command <code>help</code> for another way
        around.
      </p>
      <p>
        In My iPhone, swipe up on the screen or use the arrows to change videos. These are my saved
        edits, so you don’t need to connect a device.
      </p>
      <a href="#credits">Credits &amp; source code</a>
    </article>
  );
}

export default function App() {
  const hash = useHash();
  const project = PROJECTS.find((p) => hash === "project-" + p.slug),
    post = POSTS.find((p) => hash === "post-" + p.slug);
  const id = project
    ? "projects"
    : post
      ? "writing"
      : hash === "guestbook"
        ? "compose"
        : hash === "story"
          ? "about"
          : Object.hasOwn(apps, hash)
            ? hash
            : "home";
  const title = project?.title || post?.title || apps[id];
  const [menu, show] = useState(""),
    [max, zoom] = useState(false),
    [mini, minimise] = useState(false);
  const [pref, set] = useState(() => {
    const saved = store.get("desktop", {});
    return {
      dark: saved.dark ?? false,
      sound: saved.sound ?? true,
      motion: saved.motion ?? !reduceMotion,
      // The previous version saved its default Coast even when only sound changed.
      wall: saved.wall === "Coast" && saved.motion === undefined ? train : saved.wall || train,
    };
  });
  const { dark, sound, wall } = pref;
  const win = useRef(),
    drag = useRef();
  function change(k, v) {
    const next = { ...pref, [k]: v };
    store.set("desktop", next);
    set(next);
  }
  useLayoutEffect(() => {
    document.documentElement.dataset.sound = sound ? "on" : "off";
  }, [sound]);
  useLayoutEffect(() => {
    document.title = title + " — " + PROFILE.name;
    show("");
    minimise(false);
    zoom(false);
    if (win.current) {
      win.current.style.translate = "";
      win.current.querySelector(".content").scrollTop = 0;
    }
  }, [hash]);
  useEffect(() => {
    const keys = (e) => {
      if (e.key === "Escape") {
        if (menu) show("");
        else if (mini) minimise(false);
        else location.hash = "desktop";
      }
    };
    const fit = () => {
      if (win.current) win.current.style.translate = "";
    };
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("resize", fit);
    };
  }, [menu, mini]);
  const actions = {
    "Dark mode": () => change("dark", !dark),
    "Sound effects": () => change("sound", !sound),
    Zoom: () => zoom(!max),
    Minimise: () => minimise(true),
    Restore: () => minimise(false),
  };
  const menus = {
    Finder: ["home", "finder", "settings", "credits"],
    File: ["projects", "writing", "compose", "contact", "desktop"],
    View: [
      "Dark mode",
      "Sound effects",
      "settings",
      ...(id === "desktop" ? [] : mini ? ["Restore"] : ["Zoom", "Minimise"]),
    ],
    Go: [...shortcuts, "blender", "terminal", "contact", "activity", "news"],
    Help: ["help", "about", "credits"],
  };
  function start(e) {
    if (max || e.target.closest("button") || innerWidth < 761) return;
    const { x, y } = win.current.getBoundingClientRect();
    drag.current = [e.clientX - x, e.clientY - y];
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const w = win.current,
      clamp = (x, min, max) => Math.max(min, Math.min(x, max));
    w.style.translate =
      clamp(e.clientX - drag.current[0], 0, innerWidth - w.offsetWidth) -
      w.offsetLeft +
      "px " +
      (clamp(e.clientY - drag.current[1], 35, innerHeight - w.offsetHeight) - w.offsetTop) +
      "px";
  }
  function open(e) {
    const a = e.target.closest("a, button");
    if (a && !a.closest(".menubutton")) show("");
    if (a?.getAttribute("href")?.startsWith("#")) {
      minimise(false);
      if (a.hash === location.hash) win.current?.querySelector(".content").scrollTo(0, 0);
    }
    if (a && !a.hasAttribute("disabled")) {
      if (a.getAttribute("href")?.startsWith("#")) beep(380, 0.11, 710);
      else if (a.getAttribute("aria-label") === "Close") beep(380, 0.11, 175);
      else beep();
    }
  }
  const pages = {
    activity: (
      <article>
        <GitHubActivity />
      </article>
    ),
    news: (
      <article>
        <TechNews />
      </article>
    ),
    home: <Welcome />,
    projects: project ? <Project p={project} /> : <Projects />,
    blender: <BlenderGallery hidden={mini} />,
    edits: <Mirror paused={mini} />,
    arcade: <Arcade hidden={mini} />,
    snake: <Arcade hidden={mini} initial="Snake" />,
    writing: post ? <Post p={post} /> : <Journal />,
    compose: <Editor />,
    contact: <Mail />,
    about: <About />,
    terminal: <Terminal />,
    credits: <Credits />,
    settings: <Settings {...pref} change={change} />,
    finder: <Finder />,
    search: <Finder search />,
    help: <Help />,
  };
  return (
    <div
      className={"desktop " + (dark ? "dark" : "")}
      onClickCapture={open}
      onPointerDown={(e) => {
        if (!e.target.closest(".menu")) show("");
      }}
    >
      <div className="wall">
        <Background kind={wall} animate={pref.motion} />
      </div>
      <header>
        <Logo />
        {Object.entries(menus).map(([m, items]) => (
          <div key={m} className={"menu m" + m}>
            <button
              className="menubutton"
              aria-expanded={menu === m}
              onClick={() => show(menu === m ? "" : m)}
              onMouseEnter={() => menu && show(m)}
            >
              {m}
            </button>
            {menu === m && (
              <div className="pop">
                {items.map((i) =>
                  actions[i] ? (
                    <button key={i} onClick={actions[i]}>
                      {i}
                      {(dark && i === "Dark mode") || (sound && i === "Sound effects") ? " ✓" : ""}
                    </button>
                  ) : (
                    <a key={i} href={"#" + i}>
                      {i === "desktop" ? "Show desktop" : apps[i]}
                    </a>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
        <div className="utilities">
          <button
            aria-label="Sound effects"
            aria-pressed={sound}
            onClick={() => change("sound", !sound)}
          >
            <i className={"ti ti-volume" + (sound ? "" : "-off")} />
          </button>
          <button aria-label="Dark mode" aria-pressed={dark} onClick={() => change("dark", !dark)}>
            <i className={"ti ti-" + (dark ? "sun" : "moon")} />
          </button>
          <a aria-label="Search" href="#search">
            <i className="ti ti-search" />
          </a>
          <a aria-label="Control centre" href="#settings">
            <i className="ti ti-adjustments-horizontal" />
          </a>
          <Clock />
        </div>
      </header>
      <nav className="shortcuts" aria-label="Desktop">
        {shortcuts.map((i) => (
          <Shortcut key={i} id={i} />
        ))}
      </nav>
      <nav className="right" aria-label="Desktop shortcuts">
        <Shortcut id="finder" icon="disk" title="Macintosh HD" />
        <Shortcut id="blender" title="Blender" />
        <Shortcut id="contact" title="Contact" />
      </nav>
      {id !== "desktop" && (
        <main
          ref={win}
          aria-label={title}
          className={"window " + id + (max ? " max" : "") + (mini ? " mini" : "")}
          inert={mini ? "" : undefined}
        >
          <div
            className="titlebar"
            onPointerDown={start}
            onPointerMove={move}
            onLostPointerCapture={() => (drag.current = null)}
            onDoubleClick={(e) => {
              if (!e.target.closest("button")) zoom(!max);
            }}
          >
            <div className="lights">
              <button aria-label="Close" onClick={() => (location.hash = "desktop")}>
                ×
              </button>
              <button aria-label="Minimise" onClick={() => minimise(true)}>
                −
              </button>
              <button aria-label="Zoom" onClick={() => zoom(!max)}>
                +
              </button>
            </div>
            <b>{title}</b>
          </div>
          <div className="content" key={hash}>
            {pages[id]}
          </div>
        </main>
      )}
      <nav className="dock" aria-label="Dock">
        {dock.map((i) => (
          <a
            key={i}
            data-tip={apps[i]}
            href={"#" + i}
            aria-label={apps[i]}
            aria-current={id === i ? "page" : undefined}
          >
            <Icon id={i} />
          </a>
        ))}
        {mini && (
          <button
            aria-label={"Restore " + title}
            data-tip={"Restore " + title}
            onClick={() => minimise(false)}
          >
            <Icon id={id} />
          </button>
        )}
      </nav>
    </div>
  );
}

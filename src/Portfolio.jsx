import { useState } from "react";
import Mac from "./Mac";
import Icon from "./Icon";
import { PROFILE as me, PROJECTS, ABOUT, IMAGE_CREDITS, STACK } from "./data";
import Stage from "./components/Stage";
import { CLIPS } from "./lib";

export function Welcome() {
  return (
    <div className="welcome">
      <section>
        <div>
          <h1>
            Hi, I’m
            <br />
            Emmanuel.
          </h1>
          <p>
            I’m studying software engineering at Brunel University London. If you’ve seen my anime edits,
            you probably know me as <a href="#edits">rutovfx</a>.
          </p>
          <p>
            I wrote my first game, <a href="#snake">Snake</a>, in C++ on a PC I built in Accra from parts
            I’d salvaged from my friends’ old computers.
          </p>
          <div className="buttons">
            <a className="btn primary" href="#projects">
              View projects <i className="ti ti-arrow-right" />
            </a>
            <a className="btn" href="#about">
              My story
            </a>
          </div>
        </div>
        <Mac />
      </section>
      <footer>
        <a href="#contact">
          <i />
          {me.status ? me.status[0].toUpperCase() + me.status.slice(1) : "Get in touch"}
        </a>
        <span>
          <i className="ti ti-map-pin" /> {me.location}
        </span>
      </footer>
    </div>
  );
}
export function Projects() {
  const [q, set] = useState("");
  const results = PROJECTS.filter((p) =>
    [p.title, p.summary, ...p.tags].join(" ").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <article>
      <div className="row">
        <h1>Selected projects</h1>
        <input
          type="search"
          aria-label="Filter projects"
          placeholder="Search projects or tools"
          onChange={(e) => set(e.target.value)}
        />
      </div>
      <p>
        A mix of uni projects and things I’ve made for myself. Some of my other work is in private
        repositories.
      </p>
      {results.map((p) => (
        <a className="item" href={"#project-" + p.slug} key={p.slug}>
          {p.image ? <img alt="" src={p.image} /> : <Icon id="projects" />}
          <div>
            <h2>{p.title}</h2>
            {p.summary}
            <small>{p.tags.join(" · ")}</small>
          </div>
          <i className="ti ti-chevron-right" />
        </a>
      ))}
      {!results.length && <p>No projects match that search.</p>}
    </article>
  );
}
export function Project({ p }) {
  return (
    <article>
      <a href="#projects">← Selected projects</a>
      <h1>{p.title}</h1>
      <small>{[p.year, ...p.tags].join(" · ")}</small>
      <p>{p.what}</p>
      <div className="buttons">
        {Object.entries(p.links).map(
          ([key, url]) =>
            url && (
              <a key={key} className="btn" href={url} target="_blank" rel="noreferrer">
                {{ github: "Source code", demo: "Watch demo", site: "Website" }[key]} ↗
              </a>
            ),
        )}
        {p.slug === "fookupscaler" && (
          <a href="#edits" className="btn primary">
            See my edits
          </a>
        )}
      </div>
      {p.image && <img src={p.image} alt={p.title} />}
      {p.how.length > 0 && (
        <>
          <h2>How it works</h2>
          <ul>
            {p.how.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </>
      )}
      {p.run && (
        <>
          <h2>Run it locally</h2>
          <pre>{p.run}</pre>
        </>
      )}
    </article>
  );
}
export function About() {
  const [view, set] = useState("My story");
  return (
    <article>
      <h1>Emmanuel Mensah</h1>
      <div className="buttons">
        {["My story", "Education", "Tools"].map((t) => (
          <button className="btn" aria-pressed={view === t} key={t} onClick={() => set(t)}>
            {t}
          </button>
        ))}
        <a className="btn" href="#contact">
          Get in touch
        </a>
      </div>
      {view === "My story" ? (
        <>
          <p>
            I’m Emmanuel Mensah. I grew up in Accra, moved back to the UK at 17 and now study Computer
            Science at Brunel University London. I speak Twi and English.
          </p>
          {ABOUT.story.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              {s.image && <img loading="lazy" src={s.image} alt={s.alt} />}
              {s.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {s.game === "snake" && (
                <a className="btn" href="#snake">
                  Play the browser version of Snake
                </a>
              )}
            </section>
          ))}
          <h2>Away from the keyboard</h2>
          <p>{ABOUT.outside}</p>
          <p>
            Pinball was one of my favourite games growing up. You can play a round in the{" "}
            <a href="#arcade">Arcade</a>.
          </p>
          <div className="buttons">
            <a className="btn primary" href="#projects">
              Selected projects
            </a>
            <a className="btn" href="#edits">
              My edits
            </a>
            <a className="btn" href="#blender">
              Blender renders
            </a>
          </div>
          <a href="#credits">Photo credits</a>
        </>
      ) : view === "Education" ? (
        <>
          {ABOUT.education.map((s) => (
            <section key={s.course}>
              <h2>{s.course}</h2>
              <strong>
                {s.place} · {s.grade}
              </strong>
              <p>{s.text}</p>
            </section>
          ))}
          {ABOUT.roles.map((r) => (
            <p key={r.title}>
              <strong>
                {r.title} · {r.org}
              </strong>
              <br />
              {r.text}
            </p>
          ))}
        </>
      ) : (
        STACK.map((g) => (
          <div key={g.group}>
            <h2>{g.group}</h2>
            {g.items.join(", ")}
          </div>
        ))
      )}
    </article>
  );
}
export function Mail() {
  const [message, set] = useState("Copy address");
  return (
    <article>
      <Icon id="contact" />
      <h1>Get in touch</h1>
      <p>
        I’m looking for a software engineering placement. If you’re hiring, have a question about a
        project or want to talk about editing, you can reach me here.
      </p>
      <a href={"mailto:" + me.email}>{me.email}</a>{" "}
      <button
        className="btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(me.email);
            set("Copied!");
          } catch {
            set("Select the address to copy");
          }
        }}
      >
        {message}
      </button>
      <h2>Elsewhere</h2>
      <a className="item" href="#activity">
        Recent GitHub activity →
      </a>
      {Object.entries({
        GitHub: "https://github.com/" + me.github,
        LinkedIn: me.linkedin,
        YouTube: me.youtube,
        TikTok: me.tiktok,
        "Spotify playlist": me.spotify,
        Instagram: me.instagram,
      }).map(([s, u]) => (
        <a className="item" key={s} href={u} target="_blank" rel="noreferrer">
          {s} ↗
        </a>
      ))}
    </article>
  );
}
export function Credits() {
  return (
    <article>
      <h1>Credits</h1>
      <p>
        This desktop is built with React and Vite. The phone and rotating gallery are adapted from the
        earlier portfolio. The pixel artwork is drawn in code. Interface icons by{" "}
        <a href="https://tabler.io/icons">Tabler</a> (MIT).
      </p>
      <a href={"https://github.com/" + me.repo}>Portfolio on GitHub ↗</a>
      <h2>Photography</h2>
      {IMAGE_CREDITS.map((x) => (
        <p key={x.file}>
          <a href={x.source}>{x.what}</a> · {x.author} · {x.license}
        </p>
      ))}
    </article>
  );
}
export function Terminal() {
  const [lines, write] = useState([]),
    [input, type] = useState("");
  function submit(e) {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    const commands = {
      help: "whoami, ls, open <name>, pwd, clear",
      ls: "about  projects  writing  edits  blender  arcade  settings  contact  home",
      whoami: "Emmanuel Mensah · Computer Science at Brunel University London",
      pwd: "/Users/emmanuel",
    };
    if (cmd.startsWith("open ") && commands.ls.split(/ +/).includes(cmd.slice(5))) {
      location.hash = cmd.slice(5);
      return;
    }
    write(
      cmd === "clear"
        ? []
        : [
            ...lines,
            "$ " + input,
            Object.hasOwn(commands, cmd) ? commands[cmd] : "Unknown command. Type help.",
          ],
    );
    type("");
    requestAnimationFrame(() => e.target.scrollIntoView({ block: "nearest" }));
  }
  return (
    <div className="shell">
      Emmanuel’s Mac · Type help for commands.<pre>{lines.join("\n")}</pre>
      <form onSubmit={submit}>
        $ <input autoFocus value={input} aria-label="Command" onChange={(e) => type(e.target.value)} />
      </form>
    </div>
  );
}
export function Mirror({ paused }) {
  const [clip, set] = useState(CLIPS[0]),
    [choice, choose] = useState(null);
  const [listening, setListening] = useState(false);
  return (
    <div className="mirror" style={{ "--cover": 'url("' + clip.poster + '")' }}>
      <div className="mirror-label">
        <span>
          <i className="ti ti-device-mobile" /> rutovfx · {clip.title}
        </span>
        <a className="render-link" href="#blender">
          <i className="ti ti-box" /> Blender renders
        </a>
        <a
          className="spotify-link"
          href={me.spotify}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setListening(true)}
        >
          <i className="ti ti-brand-spotify" aria-hidden="true" /> My Spotify playlist ↗
        </a>
      </div>
      <Stage
        onClip={set}
        paused={paused}
        choice={choice}
        listening={listening}
        onResume={() => setListening(false)}
      />
      <p>
        Swipe up for the next edit or pick one below. I made{" "}
        <a href="#project-fookupscaler">FookUpscaler</a> to upscale the footage I use here.
      </p>
      <div className="gallery" id="gallery">
        {CLIPS.map((c, i) => (
          <button
            key={c.url}
            aria-pressed={c === clip}
            onClick={(e) => {
              choose({ i });
              e.currentTarget.closest(".content").scrollTop = 0;
            }}
          >
            <img src={c.poster} alt="" />
            {c.title}
          </button>
        ))}
      </div>
      <h2 className="frames-title">Title frames</h2>
      <div className="gallery frames">
        {CLIPS.filter((c) => c.artwork).map((c) => (
          <a
            key={c.artwork}
            href={c.artwork}
            target="_blank"
            rel="noopener"
            onClick={() => setListening(true)}
          >
            <img loading="lazy" src={c.poster} alt="" />
            {c.title} ↗
          </a>
        ))}
      </div>
      <p>
        <a href={me.tiktok}>TikTok ↗</a> · <a href={me.youtube}>YouTube ↗</a>
      </p>
    </div>
  );
}

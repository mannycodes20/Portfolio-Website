import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data.js";
import GH from "../github.json";
import { Icon, ExtLink } from "./bits.jsx";
import "./activity.css";

const dayMs = 86400000;
const format = (iso, options = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
const label = (n) => n.toLocaleString("en-GB") + " contribution" + (n === 1 ? "" : "s");

function Calendar({ calendar }) {
  const { start, end, active } = calendar;
  const from = Date.parse(start),
    until = Date.parse(end > GH.contributions.recent.end ? GH.contributions.recent.end : end);
  const offset = new Date(from).getUTCDay();
  const days = Array.from({ length: 1 + (until - from) / dayMs }, (_, i) => {
    const date = new Date(from + i * dayMs).toISOString().slice(0, 10);
    const [count = 0, level = 0] = active[date] || [];
    return { date, count, level, col: Math.floor((i + offset) / 7) + 1, row: ((i + offset) % 7) + 2 };
  });
  const columns = days.at(-1).col;
  const [selected, select] = useState(null);
  const [cursor, setCursor] = useState(days.length - 1);
  const scroller = useRef(null);
  const cells = useRef([]);
  useEffect(() => {
    const el = scroller.current;
    el.scrollLeft = el.scrollWidth;
  }, []);
  const months = days
    .filter((d, i) => (i === 0 || d.date.endsWith("-01")) && d.col <= columns - 2)
    .filter((d, i, a) => !a[i + 1] || a[i + 1].col - d.col >= 2);
  function move(e, i) {
    const keys = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    cells.current[Math.min(days.length - 1, Math.max(0, i + keys[e.key]))]?.focus();
  }
  return (
    <div className="calendar">
      <div className="calendar-frame">
        <div className="week-labels">
          {["Mon", "Wed", "Fri"].map((day, i) => (
            <span key={day} style={{ gridRow: i * 2 + 3 }}>
              {day}
            </span>
          ))}
        </div>
        <div className="year-scroll" ref={scroller}>
          <div
            className="squares"
            role="group"
            aria-label="Daily contributions. Navigate with arrow keys."
            style={{ "--columns": columns }}
          >
            {months.map((d) => (
              <span key={d.date} style={{ gridColumn: d.col + " / span 2", gridRow: 1 }}>
                {format(d.date, { month: "short" })}
              </span>
            ))}
            {days.map((d, i) => {
              const text = label(d.count) + " on " + format(d.date);
              return (
                <button
                  key={d.date}
                  ref={(el) => (cells.current[i] = el)}
                  tabIndex={cursor === i ? 0 : -1}
                  className={"cell level" + d.level}
                  style={{ gridColumn: d.col, gridRow: d.row }}
                  title={text}
                  aria-label={text}
                  onFocus={() => {
                    setCursor(i);
                    select(text);
                  }}
                  onPointerMove={(event) => {
                    if (event.pointerType === "mouse") select(text);
                  }}
                  onClick={() => select(text)}
                  onKeyDown={(e) => move(e, i)}
                />
              );
            })}
          </div>
        </div>
      </div>
      <div className="calendar-key">
        <span aria-live="polite">{selected || format(start) + " – " + format(until)}</span>
        <div>
          Less{" "}
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} className={"cell level" + n} />
          ))}{" "}
          More
        </div>
      </div>
    </div>
  );
}

function Overview({ calendar }) {
  const { mix, active } = calendar;
  const dates = Object.keys(active).sort((a, b) => active[b][0] - active[a][0]);
  if (!dates.length) return null;
  const top = dates[0];
  const axes = [
    ["Commits", -1, 0],
    ["Pull requests", 0, 1],
    ["Code review", 0, -1],
    ["Issues", 1, 0],
  ];
  const points = mix && axes.map(([, x, y], i) => [140 + x * mix[i] * 0.72, 86 + y * mix[i] * 0.48]);
  return (
    <div className="activity-summary">
      <div>
        <h3>Activity overview</h3>
        <p>
          Contributed on{" "}
          <b>
            {dates.length} {dates.length === 1 ? "day" : "days"}
          </b>
          .
        </p>
        <p>
          Most active on <b>{format(top)}</b> with {label(active[top][0])}.
        </p>
      </div>
      {mix && (
        <svg
          viewBox="0 0 280 172"
          role="img"
          aria-label={axes.map(([s], i) => s + " " + mix[i] + "%").join(", ")}
        >
          <path d="M68 86H212 M140 38V134" fill="none" stroke="var(--graph)" />
          <polygon
            points={points.map((p) => p.join(",")).join(" ")}
            stroke="var(--graph)"
            fill="var(--graph)"
            fillOpacity=".36"
            strokeWidth="1.7"
          />
          {axes.map(([name, x, y], i) => (
            <g key={name}>
              <circle
                cx={points[i][0]}
                cy={points[i][1]}
                r="3"
                fill="var(--paper)"
                stroke="var(--graph)"
                strokeWidth="1.5"
              />
              <text x={140 + x * 107} y={83 + y * 67} textAnchor="middle" fontWeight="bold">
                {mix[i]}%
              </text>
              <text x={140 + x * 107} y={98 + y * 67} textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

function PublicCommits() {
  const [latest, set] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    const read = async (url) => {
      const res = await fetch("https://api.github.com/" + url, { signal: controller.signal });
      if (!res.ok) throw Error("Public activity unavailable");
      return res.json();
    };
    async function load() {
      const events = await read("users/" + PROFILE.github + "/events/public?per_page=100");
      const seen = new Set();
      const pushes = events
        .filter((e) => {
          if (!e.public || e.type !== "PushEvent" || !e.payload?.head || seen.has(e.payload.head))
            return false;
          seen.add(e.payload.head);
          return true;
        })
        .slice(0, 5);
      const items = await Promise.all(
        pushes.map(async (e) => {
          const sha = e.payload.head,
            repo = e.repo.name;
          const details = await read("repos/" + repo + "/commits/" + sha).catch(() => null);
          return {
            repo,
            sha,
            date: e.created_at,
            title: details?.commit?.message?.split("\n")[0] || "Pushed to " + repo.split("/")[1],
          };
        }),
      );
      if (!controller.signal.aborted) set(items);
    }
    load().catch(() => {
      if (!controller.signal.aborted) set([]);
    });
    return () => controller.abort();
  }, []);
  return (
    <>
      <h3>Recent public commits</h3>
      {!latest ? (
        <p>Loading public commits…</p>
      ) : !latest.length ? (
        <ExtLink href={"https://github.com/" + PROFILE.github}>View activity on GitHub ↗</ExtLink>
      ) : (
        <ul className="commits">
          {latest.map((c) => (
            <li key={c.sha}>
              <Icon name="git-commit" />
              <div>
                <ExtLink href={"https://github.com/" + c.repo + "/commit/" + c.sha}>{c.title}</ExtLink>
                <span>
                  {c.repo.split("/")[1]} · {c.sha.slice(0, 7)} · {format(c.date)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function GitHubActivity() {
  const [period, choose] = useState("recent");
  const { recent, years } = GH.contributions;
  const calendar = period === "recent" ? recent : years[period];
  return (
    <section className="gh">
      <div className="gh-top">
        <ExtLink href={"https://github.com/" + PROFILE.github}>
          <Icon name="brand-github" /> @{PROFILE.github} ↗
        </ExtLink>
        <select aria-label="Contribution period" value={period} onChange={(e) => choose(e.target.value)}>
          <option value="recent">Past 12 months</option>
          {Object.keys(years)
            .reverse()
            .map((y) => (
              <option key={y}>{y}</option>
            ))}
        </select>
      </div>
      <h1>
        {label(calendar.total)} {period === "recent" ? "in the last year" : "in " + period}
      </h1>
      <Calendar calendar={calendar} key={period} />
      <Overview calendar={calendar} />
      <div className="gh-stats">
        {[
          [GH.publicRepos, "Public repos"],
          [GH.stars, "Stars earned"],
          [GH.languages[0]?.[0] || "—", "Top language"],
          [GH.since, "Joined GitHub"],
        ].map(([v, title]) => (
          <div key={title}>
            <b>{v}</b>
            {title}
          </div>
        ))}
      </div>
      <small>Public profile updated {format(GH.synced)}</small>
      {period === "recent" ? (
        <PublicCommits />
      ) : (
        <ExtLink
          href={
            "https://github.com/" +
            PROFILE.github +
            "?tab=overview&from=" +
            period +
            "-01-01&to=" +
            period +
            "-12-31"
          }
        >
          View {period} on GitHub ↗
        </ExtLink>
      )}
    </section>
  );
}

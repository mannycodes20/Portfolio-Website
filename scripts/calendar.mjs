// Read only the anonymous profile calendar. Never send a token or store the page HTML.
const dayMs = 86400000;
const attr = (tag, name) => tag.match(new RegExp("\\b" + name + '="([^"]*)"'))?.[1];

export function readCalendar(html) {
  const desc = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\b/i,
  );
  if (!desc) throw Error("Missing public contribution total");
  const total = Number(desc[1].replaceAll(",", ""));
  const counts = new Map();
  for (const [, tag, raw] of html.matchAll(/<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions? on\b/gi)) {
    counts.set(attr(tag, "for"), raw.toLowerCase() === "no" ? 0 : Number(raw.replaceAll(",", "")));
  }
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = attr(tag, "data-date"),
      level = Number(attr(tag, "data-level")),
      count = counts.get(attr(tag, "id"));
    if (
      !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isInteger(count) ||
      !Number.isInteger(level) ||
      level < 0 ||
      level > 4 ||
      Boolean(level) !== Boolean(count)
    )
      throw Error("Unexpected GitHub calendar cell");
    days.push({ date, count, level });
  }
  // GitHub sends one row per weekday. Sort before checking for missing or duplicate days.
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (
    !days.length ||
    days.some((d, i) => Date.parse(d.date) !== Date.parse(days[0].date) + i * dayMs) ||
    days.reduce((n, d) => n + d.count, 0) !== total
  )
    throw Error("Incomplete contribution calendar");
  const summary = attr(html, "data-percentages");
  let mix = null;
  if (summary) {
    const values = JSON.parse(summary.replaceAll("&quot;", '"'));
    const selected = ["Commits", "Pull requests", "Code review", "Issues"].map((k) => values[k]);
    if (selected.every((n) => Number.isFinite(n) && n >= 0 && n <= 100)) mix = selected;
  }
  // Store sparse daily values plus date limits, never repository names or activity text.
  return {
    start: days[0].date,
    end: days.at(-1).date,
    total,
    mix,
    active: Object.fromEntries(days.filter((d) => d.count).map((d) => [d.date, [d.count, d.level]])),
  };
}

export async function calendars(user, since) {
  const base = "https://github.com/users/" + encodeURIComponent(user) + "/contributions";
  async function load(query = "") {
    const response = await fetch(base + query, {
      headers: { "Accept-Language": "en-US", "User-Agent": "portfolio-calendar" },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw Error("Calendar request failed (" + response.status + ")");
    return readCalendar(await response.text());
  }
  const recent = await load();
  if (Date.parse(recent.end) - Date.parse(recent.start) < 364 * dayMs)
    throw Error("Missing weeks from yearly profile");
  const years = {};
  for (let year = Number(recent.end.slice(0, 4)); year >= Number(since) && year >= 2008; year--) {
    const from = year + "-01-01",
      to = year + "-12-31";
    const calendar = await load("?from=" + from + "&to=" + to);
    if (calendar.start !== from || calendar.end < (to < recent.end ? to : recent.end))
      throw Error("Incomplete calendar for " + year);
    years[year] = calendar;
  }
  return { recent, years };
}

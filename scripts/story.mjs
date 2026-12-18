// Run only after reading and approving a story. Publish a snapshot, never live issue text.
import { readFile, writeFile } from "node:fs/promises";
import { PROFILE, POSTS } from "../src/data.js";
const number = process.argv[2];
if (!/^[1-9]\d*$/.test(number)) throw Error("Use npm run story -- ISSUE_NUMBER");
const result = await fetch("https://api.github.com/repos/" + PROFILE.repo + "/issues/" + number);
if (!result.ok) throw Error("GitHub returned " + result.status);
const issue = await result.json();
const slug = "reader-" + number;
if (issue.pull_request || !issue.title.startsWith("[Story] ") || POSTS.some((p) => p.slug === slug))
  throw Error("Expected a new [Story] issue.");
const [by, ...parts] = issue.body.trim().split(/\r?\n\s*\r?\n/);
const author = by.replace(/^By /, "").trim();
const body = parts.map((x) => x.trim()).filter(Boolean);
if (!by.startsWith("By ") || !author || !body.length)
  throw Error("Expected By NAME, a blank line, then the story.");
const path = "src/readers.json";
const stories = JSON.parse(await readFile(path, "utf8"));
stories.unshift({
  slug,
  title: issue.title.slice(8),
  author,
  body,
  type: "Reader story",
  minutes: Math.ceil(body.join(" ").split(/\s+/).length / 220),
  excerpt: body[0].slice(0, 145) + (body[0].length > 145 ? "…" : ""),
  date: new Date().toISOString().slice(0, 10),
});
await writeFile(path, JSON.stringify(stories, null, 2) + "\n");
console.log("Review src/readers.json before publishing. Nothing has been uploaded.");

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PROJECTS, EDITS, POSTS, ABOUT, RENDERS } from "../src/data.js";
import { step, table, launch, flipper } from "../src/pinball.js";

test("Project and journal URLs are unique, and local assets exist", () => {
  for (const group of [PROJECTS, POSTS]) {
    const slugs = group.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
  }
  for (const item of [...PROJECTS, ...EDITS, ...ABOUT.story]) {
    for (const path of [item.image, item.poster, item.video, item.artwork].filter(Boolean)) {
      if (path.startsWith("assets/")) assert.ok(existsSync("public/" + path), path);
    }
  }
});
test("A launched ball can hit bumpers, drain and restart after three balls", () => {
  const t = table();
  for (let ball = 3; ball > 0; ball--) {
    launch(t);
    t.vy = -925;
    for (let i = 0; t.live && i < 60 * 240; i++) step(t, [false, false], 1 / 240, () => {});
    assert.equal(t.balls, ball - 1);
    assert.equal(t.live, false);
    assert.ok(t.score > 0);
  }
  launch(t);
  assert.equal(t.balls, 3);
  assert.equal(t.score, 0);
});
test("Flippers move independently and lift an incoming ball", () => {
  const t = table();
  Object.assign(t, { x: 114, y: 392, vy: 140, live: true });
  for (let i = 0; i < 12; i++) step(t, [true, false], 1 / 240, () => {});
  assert.ok(flipper(t, 0)[3] < flipper(t, 1)[3]);
  assert.ok(t.vy < 0);
});

import { newRound, advance, size } from "../src/snake.js";
test("Snake grows, rejects a reversal and stops at a wall", () => {
  const start = newRound();
  start.food = start.body[0] + 1;
  const next = advance(start, -1, () => 0);
  assert.equal(next.body.length, 4);
  assert.ok(!next.body.includes(next.food));
  assert.equal(advance({ ...start, body: [size - 1] }, 1).phase, "Game over");
});

import { readCalendar } from "./calendar.mjs";
import GH from "../src/github.json" with { type: "json" };

test("A public contribution snapshot matches GitHub totals for every period", () => {
  for (const item of [GH.contributions.recent, ...Object.values(GH.contributions.years)]) {
    assert.equal(
      Object.values(item.active).reduce((n, [count]) => n + count, 0),
      item.total,
    );
    for (const date of Object.keys(item.active)) {
      assert.ok(date >= item.start && date <= item.end);
    }
  }
});
test("GitHub calendar links tooltips by ID, excludes profile text and rejects missing counts", () => {
  const html =
    '<h2 id="js-contribution-activity-description">2 contributions</h2>' +
    '<td data-date="2026-01-02" id="b" data-level="2"></td><td data-date="2026-01-01" id="a" data-level="0"></td>' +
    '<tool-tip for="a">No contributions on January 1st.</tool-tip><tool-tip for="b">2 contributions on January 2nd.</tool-tip>' +
    '<div data-percentages="{&quot;Commits&quot;:100,&quot;Pull requests&quot;:0,&quot;Code review&quot;:0,&quot;Issues&quot;:0}">ignored repository text</div>';
  assert.deepEqual(readCalendar(html), {
    start: "2026-01-01",
    end: "2026-01-02",
    total: 2,
    active: { "2026-01-02": [2, 2] },
    mix: [100, 0, 0, 0],
  });
  assert.throws(() => readCalendar(html.replace('for="a"', 'for="c"')));
  assert.throws(() => readCalendar(html.replace("2 contributions on", "3 contributions on")));
});

import { CLIPS } from "../src/lib.js";
test("Every local video is in the phone queue and has a distinct link", () => {
  assert.deepEqual(
    CLIPS.map((c) => c.url),
    EDITS.filter((c) => c.video).map((c) => c.url),
  );
  assert.equal(new Set(CLIPS.map((c) => c.url)).size, CLIPS.length);
});
test("Render thumbnails, source files and both wallpaper modes are available", () => {
  for (const shot of RENDERS) {
    for (const path of [shot.poster, shot.src]) assert.ok(existsSync("public/" + path), path);
  }
  for (const file of ["passenger-wall.jpg", "passenger.mp4"])
    assert.ok(existsSync("public/assets/blender/" + file));
});

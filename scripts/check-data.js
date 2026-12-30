// Checks src/data/*.json for mistakes before the site is built.
// Runs automatically as part of `npm run build`, so a typo fails the deploy
// (and the live site stays as it was) instead of publishing a broken scoreboard.
//
//   npm run check     ← run it by hand

import { readFileSync } from "node:fs";

const errors = [];
const fail = msg => errors.push(msg);

function load(path) {
  try {
    return JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
  } catch (e) {
    console.error(`✖ ${path} is not valid JSON: ${e.message}`);
    console.error("  Common causes: a missing comma between lines, a comma after the last line, or a missing quote.");
    process.exit(1);
  }
}

const players = load("src/data/players.json");
const matches = load("src/data/matches.json");

// ── players ──
const names = new Set();
players.forEach((p, i) => {
  const where = `players.json entry ${i + 1}`;
  if (!p.name) fail(`${where}: missing "name"`);
  else if (names.has(p.name)) fail(`${where}: "${p.name}" is listed twice`);
  else names.add(p.name);
  if (!p.emoji) fail(`${where} (${p.name}): missing "emoji"`);
  if (!/^#[0-9a-f]{6}$/i.test(p.color ?? "")) fail(`${where} (${p.name}): "color" should look like "#ff6fb5"`);
});

// ── matches ──
const isRealDate = d => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d ?? "")) return false;
  const [y, m, day] = d.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, day));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === day;
};

let prev = null;
matches.forEach((m, i) => {
  const where = `match ${m.match ?? `(entry ${i + 1})`}`;

  if (m.match !== i + 1) fail(`${where}: expected match number ${i + 1} here; numbers should go 1, 2, 3… in order with no gaps`);

  if (!isRealDate(m.date)) fail(`${where}: date "${m.date}" should be a real date written YYYY-MM-DD, e.g. "2026-12-27"`);
  else if (prev && m.date < prev) fail(`${where}: date ${m.date} is earlier than the match before it (${prev})`);
  if (isRealDate(m.date)) prev = m.date;

  if (!Array.isArray(m.players) || m.players.length < 2) {
    fail(`${where}: "players" should list at least two names`);
    return;
  }
  const seen = new Set();
  for (const n of m.players) {
    if (!names.has(n)) fail(`${where}: unknown player "${n}" (names must match players.json exactly, including capitals)`);
    if (seen.has(n)) fail(`${where}: "${n}" is listed twice in players`);
    seen.add(n);
  }
  if (!names.has(m.winner)) fail(`${where}: unknown winner "${m.winner}"`);
  else if (!seen.has(m.winner)) fail(`${where}: winner "${m.winner}" is not in that match's players list`);
});

if (errors.length) {
  console.error(`✖ Found ${errors.length} problem${errors.length > 1 ? "s" : ""} in the scoreboard data:\n`);
  for (const e of errors) console.error(`  • ${e}`);
  process.exit(1);
}
console.log(`✔ Data looks good: ${players.length} players, ${matches.length} matches.`);

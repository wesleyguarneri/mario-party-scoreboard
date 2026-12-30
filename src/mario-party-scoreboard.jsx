import { useState, useEffect, useRef } from "react";
import "./scoreboard.css";
import playersData from "./data/players.json";
import matchesData from "./data/matches.json";

// Data lives in src/data/*.json — see README for how to add a match.
const players = playersData;
const PLAYER_BY_NAME = Object.fromEntries(players.map(p => [p.name, p]));
const emojiOf = name => PLAYER_BY_NAME[name]?.emoji ?? "❓";
const colorOf = name => PLAYER_BY_NAME[name]?.color ?? "#3d7bff";

// The JSON lists players by name only; fill in emojis here so the UI has them handy.
const matches = [...matchesData]
  .sort((a, b) => a.match - b.match)
  .map(m => ({
    num: m.match,
    date: m.date,
    winner: m.winner,
    emoji: emojiOf(m.winner),
    players: m.players.map(name => ({ name, emoji: emojiOf(name) })),
  }));

const rankLabels = ["1ST","2ND","3RD","4TH","5TH","6TH","7TH","8TH","9TH","10TH"];

// Every stat comes from `matches`, so the scoreboard and player pages always agree.
const playerStats = players.map(p => {
  const played = matches.filter(m => m.players.some(q => q.name === p.name)).length;
  const wins   = matches.filter(m => m.winner === p.name).length;
  return { ...p, played, totalWins: wins, winRate: played ? wins / played : null };
});

// Scoreboard sort options. `value` orders the players (higher is better); tied values share a rank.
// `tiebreak` only decides who is listed first within a tie.
const SORTS = {
  wins: {
    label:"WINS", column:"WINS", icon:"⭐",
    value: p => p.totalWins,
    tiebreak: (a, b) => (b.winRate ?? -1) - (a.winRate ?? -1),
    display: p => p.totalWins,
  },
  played: {
    label:<><span className="sort-long">GAMES </span>PLAYED</>, column:"PLAYED", icon:"🎲",
    value: p => p.played,
    tiebreak: (a, b) => b.totalWins - a.totalWins,
    display: p => p.played,
  },
  rate: {
    label:"WIN RATE", column:"WIN %", icon:"🎯",
    // Players with no games go to the bottom instead of tying with 0%.
    value: p => p.winRate ?? -1,
    tiebreak: (a, b) => b.played - a.played,
    display: p => p.winRate === null ? "—" : `${Math.round(p.winRate * 100)}%`,
  },
};

function rankPlayers(sortKey) {
  const { value, tiebreak } = SORTS[sortKey];
  const sorted = [...playerStats].sort((a, b) =>
    value(b) - value(a) || tiebreak(a, b) || a.name.localeCompare(b.name)
  );
  return sorted.map(p => ({
    ...p,
    rank: sorted.findIndex(q => value(q) === value(p)),
    score: value(p),
  }));
}

// Player pages show rank by wins.
const rankedPlayers = rankPlayers("wins");

// ─── ROUTING ─────────────────────────────────────────────────────────────────
// Hash-based routes so the site works on any static host without server config:
//   #/                → scoreboard
//   #/matches         → full match history
//   #/chart           → wins-over-time line chart
//   #/player/<name>   → player detail

const playerHref = name => `#/player/${encodeURIComponent(name)}`;

function parseRoute(hash) {
  const path = hash.replace(/^#/, "") || "/";
  const playerMatch = path.match(/^\/player\/(.+)$/);
  if (playerMatch) return { page: "player", name: decodeURIComponent(playerMatch[1]) };
  if (path === "/matches") return { page: "matches" };
  if (path === "/chart") return { page: "chart" };
  return { page: "home" };
}

function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return parseRoute(hash);
}

// ─── DATES ───────────────────────────────────────────────────────────────────
// Dates are stored as "YYYY-MM-DD" and split by hand: `new Date("2026-04-02")`
// is read as UTC midnight, which shows as the previous day in US time zones.

const MONTHS = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const MONTHS_LONG = ["JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE","JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"];

function splitDate(date) {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m, d };
}
const formatDate  = date => { const { y, m, d } = splitDate(date); return `${MONTHS[m-1]} ${d}, ${y}`; };
// No year: used on the timeline, where the month headings already show it.
const formatShortDate = date => { const { m, d } = splitDate(date); return `${MONTHS[m-1]} ${d}`; };
const formatMonth = date => { const { y, m } = splitDate(date); return `${MONTHS_LONG[m-1]} ${y}`; };


// ─── SHARED UI ───────────────────────────────────────────────────────────────

function Avatar({ emoji, size = "md" }) {
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      {emoji}
    </span>
  );
}

function Shell({ children }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 30);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`app${ready ? " ready" : ""}`}>
      {/* soft glows over the background gradient */}
      <div className="glows" aria-hidden="true">
        <span className="glow g1" /><span className="glow g2" /><span className="glow g3" />
      </div>
      <div className="column">{children}</div>
    </div>
  );
}

function PageHeader({ subtitle }) {
  return (
    <header className="header pop">
      <h1 className="title">
        <span className="title-top">MARIO PARTY</span>
        <span className="title-bottom">SCOREBOARD</span>
      </h1>
      <div><span className="subtitle">{subtitle}</span></div>
    </header>
  );
}

function NavMenu({ page }) {
  const items = [
    { href:"#/",        icon:"🏆", label:"Scoreboard",    active: page === "home" },
    { href:"#/matches", icon:"🎲", label:"Match History", active: page === "matches" },
    { href:"#/chart",   icon:"📈", label:"Wins Chart",    active: page === "chart" },
  ];
  return (
    <nav aria-label="Main menu" className="nav pop pop-d1">
      {items.map(it => (
        <a key={it.href} href={it.href}
           className={`nav-tab${it.active ? " active" : ""}`}
           aria-current={it.active ? "page" : undefined}>
          <span aria-hidden="true">{it.icon}</span>
          <span>{it.label}</span>
        </a>
      ))}
    </nav>
  );
}

function SectionTitle({ icon, children, count }) {
  return (
    <h2 className="section-title">
      <span aria-hidden="true">{icon}</span>
      {children}
      {count !== undefined && <span className="count">{count}</span>}
    </h2>
  );
}

function EmptyNote({ children }) {
  return <div className="card empty-note">{children}</div>;
}

// ─── MATCH TIMELINE ──────────────────────────────────────────────────────────

// `highlight` is the name of the player whose page we're on, if any.
function MatchRow({ match: m, highlight }) {
  const won = highlight && m.winner === highlight;
  const players = [...m.players].sort((a,b) => a.name.localeCompare(b.name));
  return (
    <div className={`card match-row${won ? " won" : ""}`}>
      {/* LEFT: match number + date */}
      <div className="match-num-block">
        <span className="match-num-label">MATCH</span>
        <span className="match-num">{m.num}</span>
        <time dateTime={m.date} title={formatDate(m.date)} className="match-date">{formatShortDate(m.date)}</time>
        {highlight && (
          <span className={`result ${won ? "win" : "loss"}`}>{won ? "WIN" : "LOSS"}</span>
        )}
      </div>

      {/* MIDDLE: winner — big emoji (trophy on its corner) with the name beside it */}
      <div className="match-winner" aria-label={`Winner: ${m.winner}`}>
        <span className="match-winner-emoji" aria-hidden="true">
          {m.emoji}
          <span className="match-winner-trophy">🏆</span>
        </span>
        {m.winner === highlight
          ? <span className="match-winner-name">{m.winner}</span>
          : <a href={playerHref(m.winner)} className="match-winner-name">{m.winner}</a>}
      </div>

      {/* RIGHT: everyone who played */}
      <div className="match-row-players" aria-label="Players">
        {players.map(p => {
          const isW = p.name === m.winner;
          const isSelf = p.name === highlight;
          const cls = ["pill", isW && "winner", isSelf && "self"].filter(Boolean).join(" ");
          const label = <>{p.emoji} {p.name}</>;
          // Don't link a player's pill back to the page you're already on.
          return isSelf
            ? <span key={p.name} className={cls}>{label}</span>
            : <a key={p.name} href={playerHref(p.name)} className={cls}>{label}</a>;
        })}
      </div>
    </div>
  );
}

// Vertical timeline, oldest match at the top, with a flag each time the month changes.
function MatchTimeline({ list, highlight }) {
  const ordered = [...list].sort((a, b) => a.num - b.num);
  const items = [];
  let lastMonth = null;
  for (const m of ordered) {
    const month = m.date.slice(0, 7);
    if (month !== lastMonth) {
      items.push({ kind:"month", key:`month-${month}`, date:m.date });
      lastMonth = month;
    }
    items.push({ kind:"match", key:`match-${m.num}`, match:m });
  }

  return (
    <div className="timeline">
      <div className="timeline-rail" aria-hidden="true" />
      <ol>
        {items.map(it => {
          if (it.kind === "month") {
            return (
              <li key={it.key} className="month">
                <span className="month-label">{formatMonth(it.date)}</span>
              </li>
            );
          }
          const m = it.match;
          const loss = highlight && m.winner !== highlight;
          return (
            <li key={it.key}>
              <span className={`node${loss ? " loss" : ""}`} style={{ "--c": colorOf(m.winner) }} aria-hidden="true" />
              <MatchRow match={m} highlight={highlight} />
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function SortControl({ sortKey, onChange }) {
  return (
    <div role="group" aria-label="Sort scoreboard by" className="sort-bar pop pop-d1">
      <span className="sort-label">SORT BY</span>
      <div className="segmented">
        {Object.entries(SORTS).map(([key, s]) => (
          <button key={key} type="button"
            className={key === sortKey ? "active" : undefined}
            aria-pressed={key === sortKey}
            onClick={() => onChange(key)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function RankBadge({ rank, none }) {
  if (none) return <span className="rank-badge none">—</span>;
  return <span className={`rank-badge${rank < 3 ? ` r${rank + 1}` : ""}`}>{rankLabels[rank]}</span>;
}

function HomePage({ sortKey, onSortChange }) {
  const last = matches[matches.length - 1];
  const sort = SORTS[sortKey];
  const ranked = rankPlayers(sortKey);
  return (
    <>
      <PageHeader subtitle={`${matches.length} MATCHES PLAYED`} />
      <NavMenu page="home" />
      <SortControl sortKey={sortKey} onChange={onSortChange} />

      {/* SCOREBOARD */}
      <div className="card board pop pop-d2">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th className="left">PLAYER</th>
              <th>{sort.column}</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((p, i) => {
              const empty = p.score <= 0;
              const isTop = p.rank === 0 && !empty;
              return (
                <tr key={p.name}
                  className={`player-row${isTop ? " leader" : ""}`}
                  style={{ animationDelay:`${.2 + i*.05}s` }}
                  onClick={() => { window.location.hash = playerHref(p.name); }}>
                  <td className="rank-cell"><RankBadge rank={p.rank} none={p.score < 0} /></td>
                  <td className="player-cell">
                    <div className="player-name">
                      <Avatar emoji={p.emoji} />
                      {/* A real link so the row is reachable by keyboard and can open in a new tab. */}
                      <a href={playerHref(p.name)} className="player-link" onClick={e => e.stopPropagation()}>
                        {p.name}
                      </a>
                      {isTop && <span aria-label="Leader">👑</span>}
                    </div>
                  </td>
                  <td className="score-cell">
                    <span className={`score ${empty ? "empty" : sortKey}`}>
                      {!empty && <span aria-hidden="true">{sort.icon}</span>}
                      {sort.display(p)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* LAST WINNER */}
      <div className="card winner-banner pop pop-d2">
        <Avatar emoji={last.emoji} size="lg" />
        <div>
          <span className="tag">LAST WINNER</span>
          <div className="winner-name">
            <a href={playerHref(last.winner)} className="player-link">{last.winner}</a>
          </div>
          <div className="winner-meta">Match {last.num} · {formatDate(last.date)}</div>
        </div>
        <span className="trophy" aria-hidden="true">🏆</span>
      </div>
    </>
  );
}

function MatchHistoryPage() {
  return (
    <>
      <PageHeader subtitle={`${matches.length} MATCHES PLAYED`} />
      <NavMenu page="matches" />
      <section className="pop pop-d2">
        <SectionTitle icon="🎲">Match History</SectionTitle>
        <MatchTimeline list={matches} />
      </section>
    </>
  );
}

function StatBox({ label, value, tone }) {
  return (
    <div className={`stat ${tone}`}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function PlayerPage({ name }) {
  const player = rankedPlayers.find(p => p.name === name);

  if (!player) {
    return (
      <>
        <PageHeader subtitle="PLAYER NOT FOUND" />
        <NavMenu page="player" />
        <EmptyNote>No player named “{name}”. Pick one from the scoreboard!</EmptyNote>
      </>
    );
  }

  const played = matches.filter(m => m.players.some(p => p.name === name));
  const won = played.filter(m => m.winner === name);
  const winRate = played.length ? Math.round((won.length / played.length) * 100) : 0;
  const rankLabel = won.length > 0 ? rankLabels[player.rank] : "—";

  return (
    <>
      <PageHeader subtitle="PLAYER PROFILE" />
      <NavMenu page="player" />

      <a href="#/" className="btn btn-sm back-link">◀ Back to scoreboard</a>

      {/* PLAYER CARD: name + emoji */}
      <section className="card hero pop pop-d1" aria-label="Player">
        <div className="hero-top">
          <Avatar emoji={player.emoji} size="xl" />
          <div style={{ minWidth:0 }}>
            <span className="tag">PLAYER</span>
            <h2 className="hero-name">{player.name}</h2>
          </div>
        </div>
        <div className="stats">
          <StatBox tone="pink"   label="RANK"     value={rankLabel} />
          <StatBox tone="yellow" label="WINS"     value={won.length} />
          <StatBox tone="blue"   label="PLAYED"   value={played.length} />
          <StatBox tone="green"  label="WIN RATE" value={`${winRate}%`} />
        </div>
      </section>

      {/* MATCHES WON */}
      <section className="pop pop-d2">
        <SectionTitle icon="🏆" count={won.length}>Matches Won</SectionTitle>
        {won.length
          ? <MatchTimeline list={won} highlight={name} />
          : <EmptyNote>No wins yet. Next game for sure!</EmptyNote>}
      </section>

      {/* MATCH HISTORY */}
      <section className="pop pop-d2">
        <SectionTitle icon="🎲" count={played.length}>Match History</SectionTitle>
        {played.length
          ? <MatchTimeline list={played} highlight={name} />
          : <EmptyNote>No matches played yet.</EmptyNote>}
      </section>
    </>
  );
}

// ─── WINS CHART ──────────────────────────────────────────────────────────────
// Cumulative wins per player, one line each. Colours come from players.json and
// should be picked from the colours below (checked for colour-blind separation
// on the cream cards). A player who reuses an earlier player's colour is drawn
// dashed so the two lines stay distinguishable.

//   #257de0 blue   #f47230 orange   #00b894 aqua    #f2a600 yellow
//   #ee7fac pink   #008a17 green    #6a4ce2 violet  #ec4647 red
//   #9c2f8a plum (a 9th colour, checked against the other eight)

const SERIES = players.map((p, i) => {
  const firstUse = players.findIndex(q => q.color.toLowerCase() === p.color.toLowerCase());
  let total = 0;
  const cumulative = matches.map(m => (total += m.winner === p.name ? 1 : 0));
  return { name: p.name, emoji: p.emoji, color: p.color, dashed: firstUse !== i, cumulative };
});

const dashKey = color => ({
  background: `repeating-linear-gradient(90deg, ${color} 0 5px, transparent 5px 8px)`,
});

function useWidth(ref) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);   // measure now; the observer handles later resizes
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return width;
}

function LineKey({ series, off }) {
  const color = off ? "#c9c1ad" : series.color;
  return <span className="line-key" style={series.dashed ? dashKey(color) : { background: color }} aria-hidden="true" />;
}

function WinsChart() {
  const wrapRef = useRef(null);
  const width = useWidth(wrapRef);
  // Legend clicks cycle each player: normal → locked (highlighted) → hidden → normal
  const [modes, setModes] = useState({});                  // { [name]: "locked" | "hidden" }
  const [legendFocus, setLegendFocus] = useState(null);   // player name hovered in the legend
  const [hover, setHover] = useState(null);               // { idx, names } from the plot

  const N = matches.length;
  const compact = width < 520;
  const H = compact ? 300 : 380;
  // right margin holds the end labels (emoji only on phones, emoji + name otherwise)
  const M = { top: 18, right: compact ? 40 : 112, bottom: 38, left: 34 };
  const plotW = Math.max(1, width - M.left - M.right);
  const plotH = H - M.top - M.bottom;

  const yMax = Math.max(1, ...SERIES.map(s => s.cumulative[N - 1]));
  const yStep = yMax <= 10 ? 1 : Math.ceil(yMax / 6);
  const yTicks = [];
  for (let v = 0; v <= yMax; v += yStep) yTicks.push(v);

  const x = i => M.left + (N === 1 ? plotW / 2 : (i / (N - 1)) * plotW);
  const y = v => M.top + plotH - (v / yMax) * plotH;

  // label every match when there's room, otherwise every 2nd/4th…
  const xEvery = Math.max(1, Math.ceil(N / Math.max(1, Math.floor(plotW / 26))));
  // (match 1 gets a label too, unless it would crowd the next one)
  const xTicks = matches.map((m, i) => i).filter(i => (i + 1) % xEvery === 0 || (i === 0 && xEvery > 2));

  const isHidden = name => modes[name] === "hidden";
  const visible = SERIES.filter(s => !isHidden(s.name));
  const locked = visible.filter(s => modes[s.name] === "locked").map(s => s.name);
  // highlighted lines: anything locked, plus whatever is being hovered right now
  const active = [...new Set([...locked, ...(hover ? hover.names : legendFocus ? [legendFocus] : [])])];
  const isActive = s => active.includes(s.name);

  // leaders drawn last so they sit on top; the active line goes on top of everything
  const drawOrder = [...visible].sort((a, b) =>
    (isActive(a) - isActive(b)) || (a.cumulative[N - 1] - b.cumulative[N - 1]));

  const byFinalWins = (a, b) => b.cumulative[N - 1] - a.cumulative[N - 1];
  const ranked = [...visible].sort(byFinalWins);
  // legend keeps every player in one fixed spot, hidden or not
  const legendOrder = [...SERIES].sort(byFinalWins);

  // End labels for every visible player with at least one win. Players on the same
  // total would print on top of each other, so labels are nudged apart (keeping their
  // order) to at least LABEL_GAP px, then shifted back up if they run off the bottom.
  const LABEL_GAP = compact ? 20 : 17;
  const endLabels = ranked
    .filter(s => s.cumulative[N - 1] > 0)
    .map(s => ({ s, lineY: y(s.cumulative[N - 1]), labelY: y(s.cumulative[N - 1]) }));
  for (let i = 1; i < endLabels.length; i++) {
    endLabels[i].labelY = Math.max(endLabels[i].labelY, endLabels[i - 1].labelY + LABEL_GAP);
  }
  const overflow = endLabels.length ? endLabels[endLabels.length - 1].labelY - (M.top + plotH) : 0;
  if (overflow > 0) {
    endLabels[endLabels.length - 1].labelY -= overflow;
    for (let i = endLabels.length - 2; i >= 0; i--) {
      endLabels[i].labelY = Math.min(endLabels[i].labelY, endLabels[i + 1].labelY - LABEL_GAP);
    }
  }

  function pick(idx, py) {
    if (!visible.length) return null;
    let best = visible[0];
    for (const s of visible) {
      if (Math.abs(y(s.cumulative[idx]) - py) < Math.abs(y(best.cumulative[idx]) - py)) best = s;
    }
    const v = best.cumulative[idx];
    return { idx, names: visible.filter(s => s.cumulative[idx] === v).map(s => s.name) };
  }

  function onPointer(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    const idx = Math.min(N - 1, Math.max(0, Math.round(((px - M.left) / plotW) * (N - 1))));
    const picked = pick(idx, py);
    // remember where the pointer is so the tooltip can follow it
    setHover(picked && { ...picked, px, py });
  }

  // keyboard: ←/→ move between matches, ↑/↓ step through players at that match
  function onKey(e) {
    const cur = hover ?? { idx: N - 1, names: ranked[0] ? [ranked[0].name] : [] };
    const order = [...visible].sort((a, b) => b.cumulative[cur.idx] - a.cumulative[cur.idx]);
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const idx = Math.min(N - 1, Math.max(0, cur.idx + (e.key === "ArrowLeft" ? -1 : 1)));
      const s = order.find(o => cur.names.includes(o.name)) ?? order[0];
      setHover(s ? pick(idx, y(s.cumulative[idx])) : null);
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const groups = [...new Set(order.map(s => s.cumulative[cur.idx]))];   // distinct values, high → low
      const at = groups.indexOf(order.find(o => cur.names.includes(o.name))?.cumulative[cur.idx]);
      const next = groups[Math.min(groups.length - 1, Math.max(0, at + (e.key === "ArrowUp" ? -1 : 1)))];
      setHover({ idx: cur.idx, names: visible.filter(s => s.cumulative[cur.idx] === next).map(s => s.name) });
    } else if (e.key === "Escape") {
      setHover(null);
    }
  }

  const NEXT_MODE = { undefined: "locked", locked: "hidden", hidden: undefined };
  const cycle = name => {
    const next = NEXT_MODE[modes[name]];
    setModes(prev => {
      const copy = { ...prev };
      if (next) copy[name] = next; else delete copy[name];
      return copy;
    });
    if (next === "hidden") setLegendFocus(null);
  };
  const MODE_HINT = {
    undefined: name => `Click to highlight ${name}'s line`,
    locked:    name => `${name} is highlighted. Click to hide the line`,
    hidden:    name => `${name} is hidden. Click to show the line`,
  };

  const tipMatch = hover ? matches[hover.idx] : null;
  const tipValue = hover && hover.names.length ? SERIES.find(s => s.name === hover.names[0]).cumulative[hover.idx] : 0;
  // Tooltip sits just below-right of the pointer, flipping left/up near the right/bottom
  // edges so it stays on the chart. With the keyboard there's no pointer, so it anchors
  // to the highlighted point instead.
  const tipX = hover ? (hover.px ?? x(hover.idx)) : 0;
  const tipY = hover ? (hover.py ?? y(tipValue)) : 0;
  const tipFlipX = tipX > width / 2;
  const tipFlipY = tipY > H / 2;
  const TIP_OFFSET = 16;
  const tipTransform = `translate(${tipFlipX ? `calc(-100% - ${TIP_OFFSET}px)` : `${TIP_OFFSET}px`}, ${tipFlipY ? `calc(-100% - ${TIP_OFFSET}px)` : `${TIP_OFFSET}px`})`;

  return (
    <div className="card chart-card">
      <div className="chart-wrap" ref={wrapRef}
        tabIndex={0}
        role="img"
        aria-label={`Line chart of cumulative wins for each player across ${N} matches. Use arrow keys to explore.`}
        onKeyDown={onKey}
        onBlur={() => setHover(null)}>
        {width > 0 && (
          <svg width={width} height={H} className="chart-svg"
            onPointerMove={onPointer} onPointerDown={onPointer} onPointerLeave={() => setHover(null)}>
            {/* grid + y axis */}
            {yTicks.map(v => (
              <g key={v}>
                <line x1={M.left} x2={M.left + plotW} y1={y(v)} y2={y(v)} className={v === 0 ? "axis-line" : "grid-line"} />
                <text x={M.left - 10} y={y(v)} dy="0.32em" textAnchor="end" className="tick">{v}</text>
              </g>
            ))}
            {/* x axis */}
            {xTicks.map(i => (
              <text key={i} x={x(i)} y={M.top + plotH + 20} textAnchor="middle" className="tick">{matches[i].num}</text>
            ))}
            <text x={M.left + plotW / 2} y={H - 2} textAnchor="middle" className="axis-title">MATCH</text>
            <text transform={`translate(10 ${M.top + plotH / 2}) rotate(-90)`} textAnchor="middle" className="axis-title">WINS</text>

            {/* crosshair */}
            {hover && <line x1={x(hover.idx)} x2={x(hover.idx)} y1={M.top} y2={M.top + plotH} className="crosshair" />}

            {/* lines */}
            {drawOrder.map(s => (
              <path key={s.name}
                d={s.cumulative.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("")}
                fill="none" stroke={s.color}
                strokeWidth={isActive(s) ? 3 : 2}
                strokeDasharray={s.dashed ? "6 4" : undefined}
                strokeLinejoin="round" strokeLinecap="round"
                opacity={active.length && !isActive(s) ? 0.18 : 1}
                style={{ transition: "opacity .15s" }} />
            ))}

            {/* end labels: dot on the line end, label to its right (with a short
                connector when it had to be nudged off its line) */}
            {endLabels.map(({ s, lineY, labelY }) => {
              const lx = x(N - 1) + (compact ? 8 : 12);
              const dim = active.length && !isActive(s);
              return (
                <g key={s.name} opacity={dim ? 0.3 : 1} style={{ transition: "opacity .15s" }}>
                  {Math.abs(labelY - lineY) > 1 && (
                    <path d={`M${x(N - 1) + 5},${lineY} L${lx - 3},${labelY}`} className="label-leader" stroke={s.color} />
                  )}
                  <circle cx={x(N - 1)} cy={lineY} r={4} fill={s.color} className="dot" />
                  <text x={lx} y={labelY} dy="0.32em" className={`end-label${isActive(s) ? " on" : ""}`}>
                    {compact ? s.emoji : `${s.emoji} ${s.name}`}
                  </text>
                </g>
              );
            })}

            {/* hovered point(s) */}
            {hover && visible.filter(isActive).map(s => (
              <circle key={s.name} cx={x(hover.idx)} cy={y(s.cumulative[hover.idx])} r={5.5} fill={s.color} className="dot" />
            ))}
          </svg>
        )}

        {/* TOOLTIP */}
        {hover && tipMatch && width > 0 && (
          <div className="chart-tip"
            style={{ left: tipX, top: tipY, transform: tipTransform }} role="status">
            <div className="tip-head">Match {tipMatch.num} · {formatDate(tipMatch.date)}</div>
            {hover.names.length > 0 && (
              <div className="tip-focus">
                <strong>{tipValue} {tipValue === 1 ? "win" : "wins"}</strong>
                <span>{hover.names.map(n => `${PLAYER_BY_NAME[n].emoji} ${n}`).join(", ")}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* LEGEND: hover to preview a line; click to lock its highlight, again to hide it, again to reset */}
      <ul className="legend" aria-label="Players">
        {legendOrder.map(s => {
          const mode = modes[s.name];
          const off = mode === "hidden";
          return (
            <li key={s.name}>
              <button type="button"
                className={`legend-item${off ? " off" : ""}${mode === "locked" ? " locked" : ""}${isActive(s) ? " on" : ""}`}
                aria-label={MODE_HINT[mode](s.name)}
                title={MODE_HINT[mode](s.name)}
                onClick={() => cycle(s.name)}
                onMouseEnter={() => !off && setLegendFocus(s.name)}
                onMouseLeave={() => setLegendFocus(null)}
                onFocus={() => !off && setLegendFocus(s.name)}
                onBlur={() => setLegendFocus(null)}>
                <LineKey series={s} off={off} />
                <span>{s.emoji} {s.name}</span>
                <span className="legend-count">{s.cumulative[N - 1]}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* TABLE VIEW: every value without hovering */}
      <details className="chart-table">
        <summary>Show as a table</summary>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Match</th>
                {ranked.map(s => <th key={s.name}>{s.emoji}<br />{s.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {matches.map((m, i) => (
                <tr key={m.num}>
                  <th scope="row">{m.num}<span className="table-date">{formatShortDate(m.date)}</span></th>
                  {ranked.map(s => (
                    <td key={s.name} className={m.winner === s.name ? "won" : undefined}>{s.cumulative[i]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="chart-note">Totals after each match. Highlighted cells mark the match's winner.</p>
      </details>
    </div>
  );
}

function ChartPage() {
  return (
    <>
      <PageHeader subtitle={`${matches.length} MATCHES PLAYED`} />
      <NavMenu page="chart" />
      <section className="pop pop-d2">
        <SectionTitle icon="📈">Wins Over Time</SectionTitle>
        <WinsChart />
      </section>
    </>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const route = useRoute();
  // Lives here (not in HomePage) so the chosen sort survives visiting a player and coming back.
  const [sortKey, setSortKey] = useState("wins");
  return (
    <Shell>
      {route.page === "player"  && <PlayerPage key={route.name} name={route.name} />}
      {route.page === "matches" && <MatchHistoryPage />}
      {route.page === "chart"   && <ChartPage />}
      {route.page === "home"    && <HomePage sortKey={sortKey} onSortChange={setSortKey} />}
    </Shell>
  );
}

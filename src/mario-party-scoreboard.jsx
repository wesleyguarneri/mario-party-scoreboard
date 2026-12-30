import { useState, useEffect } from "react";
import "./scoreboard.css";

const players = [
  { name: "Birdo",    emoji: "💅", color: "#ff6fb5", wins: [1,1,0,0,0,0] },
  { name: "The King", emoji: "👑", color: "#ffc928", wins: [0,0,1,0,0,0] },
  { name: "Swanson",  emoji: "🙈", color: "#ff8c42", wins: [0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1] },
  { name: "Dylan",    emoji: "🐸", color: "#3ccf6e", wins: [0,0,0,0,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,1] },
  { name: "Noah",     emoji: "🦖", color: "#22c3b5", wins: [0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,1] },
  { name: "Wesley",   emoji: "🍄", color: "#ff5a5a", wins: [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1] },
  { name: "Evan",     emoji: "💰", color: "#4b8bff", wins: [0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,1,1,0,0,0,1,0,1] },
  { name: "Mercy",    emoji: "🥫", color: "#a66cff", wins: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
  { name: "Sabrina",  emoji: "🐻", color: "#c08457", wins: [0,0,0,0,0,0,0,0,0,0] },
];

const matches = [
  { num: 1,  date: "2026-04-02", winner: "Birdo",    emoji: "💅", players: [{ name:"Wesley", emoji:"🍄" }, { name:"Noah", emoji:"🦖" }, { name:"Evan", emoji:"💰" }, { name:"Birdo", emoji:"💅" }] },
  { num: 2,  date: "2026-04-13", winner: "Birdo",    emoji: "💅", players: [{ name:"Birdo", emoji:"💅" }, { name:"Evan", emoji:"💰" }, { name:"Wesley", emoji:"🍄" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 3,  date: "2026-04-30", winner: "The King", emoji: "👑", players: [{ name:"Evan", emoji:"💰" }, { name:"Wesley", emoji:"🍄" }, { name:"The King", emoji:"👑" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 4,  date: "2026-05-05", winner: "Swanson",  emoji: "🙈", players: [{ name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 5,  date: "2026-05-09", winner: "Dylan",    emoji: "🐸", players: [{ name:"Birdo", emoji:"💅" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Dylan", emoji:"🐸" }] },
  { num: 6,  date: "2026-05-13", winner: "Noah",     emoji: "🦖", players: [{ name:"Birdo", emoji:"💅" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 7,  date: "2026-05-19", winner: "Dylan",    emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 8,  date: "2026-05-20", winner: "Dylan",    emoji: "🐸", players: [{ name:"Birdo", emoji:"💅" }, { name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 9,  date: "2026-05-20", winner: "Evan",     emoji: "💰", players: [{ name:"Birdo", emoji:"💅" }, { name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 10, date: "2026-05-21", winner: "Wesley",  emoji: "🍄", players: [{ name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 11, date: "2026-05-21", winner: "Noah",    emoji: "🦖", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 12, date: "2026-05-27", winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 13, date: "2026-06-01", winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 14, date: "2026-06-02", winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 15, date: "2026-06-04", winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 16, date: "2026-06-09", winner: "Noah",    emoji: "🦖", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 17, date: "2026-06-11", winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 18, date: "2026-06-26", winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 19, date: "2026-06-26", winner: "Noah",    emoji: "🦖", players: [{ name:"Birdo", emoji:"💅" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 20, date: "2026-06-29", winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 21, date: "2026-09-13", winner: "Swanson", emoji: "🙈", players: [{ name:"Evan", emoji:"💰" }, { name:"Mercy", emoji:"🥫" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 22, date: "2026-10-21", winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 23, date: "2026-11-13", winner: "Wesley",  emoji: "🍄", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 24, date: "2026-12-27", winner: "Evan",    emoji: "💰", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Mercy", emoji:"🥫" }, { name:"Wesley", emoji:"🍄" }] },
];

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
    label:"GAMES PLAYED", column:"PLAYED", icon:"🎲",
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
//   #/player/<name>   → player detail

const playerHref = name => `#/player/${encodeURIComponent(name)}`;

function parseRoute(hash) {
  const path = hash.replace(/^#/, "") || "/";
  const playerMatch = path.match(/^\/player\/(.+)$/);
  if (playerMatch) return { page: "player", name: decodeURIComponent(playerMatch[1]) };
  if (path === "/matches") return { page: "matches" };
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
const formatMonth = date => { const { y, m } = splitDate(date); return `${MONTHS_LONG[m-1]} ${y}`; };


// ─── SHARED UI ───────────────────────────────────────────────────────────────

const PLAYER_BY_NAME = Object.fromEntries(players.map(p => [p.name, p]));
const colorOf = name => PLAYER_BY_NAME[name]?.color ?? "#3d7bff";

function Avatar({ name, emoji, size = "md" }) {
  return (
    <span className={`avatar avatar-${size}`} style={{ "--c": colorOf(name) }} aria-hidden="true">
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
    { href:"#/",        label:"🏆 Scoreboard",    active: page === "home" },
    { href:"#/matches", label:"🎲 Match History", active: page === "matches" },
  ];
  return (
    <nav aria-label="Main menu" className="nav pop pop-d1">
      {items.map(it => (
        <a key={it.href} href={it.href}
           className={`btn${it.active ? " active" : ""}`}
           aria-current={it.active ? "page" : undefined}>
          {it.label}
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
      {/* LEFT: winner */}
      <div className="match-row-winner">
        <div className="match-meta">
          <span>Match {m.num}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={m.date}>{formatDate(m.date)}</time>
          {highlight && (
            <span className={`result ${won ? "win" : "loss"}`}>{won ? "Win" : "Loss"}</span>
          )}
        </div>
        <div className="match-winner">
          <Avatar name={m.winner} emoji={m.emoji} size="sm" />
          <span className="trophy-sm" aria-label="Winner">🏆</span>
          <span className="name">
            {m.winner === highlight
              ? m.winner
              : <a href={playerHref(m.winner)} className="player-link">{m.winner}</a>}
          </span>
        </div>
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
      {Object.entries(SORTS).map(([key, s]) => (
        <button key={key} type="button"
          className={`btn btn-sm${key === sortKey ? " active" : ""}`}
          aria-pressed={key === sortKey}
          onClick={() => onChange(key)}>
          {s.label}
        </button>
      ))}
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
                      <Avatar name={p.name} emoji={p.emoji} />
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
        <Avatar name={last.winner} emoji={last.emoji} size="lg" />
        <div>
          <span className="tag">LAST WINNER · MATCH {last.num} · {formatDate(last.date)}</span>
          <div className="winner-name">
            <a href={playerHref(last.winner)} className="player-link">{last.winner}</a>
          </div>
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
          <Avatar name={player.name} emoji={player.emoji} size="xl" />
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

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const route = useRoute();
  // Lives here (not in HomePage) so the chosen sort survives visiting a player and coming back.
  const [sortKey, setSortKey] = useState("wins");
  return (
    <Shell>
      {route.page === "player"  && <PlayerPage key={route.name} name={route.name} />}
      {route.page === "matches" && <MatchHistoryPage />}
      {route.page === "home"    && <HomePage sortKey={sortKey} onSortChange={setSortKey} />}
    </Shell>
  );
}

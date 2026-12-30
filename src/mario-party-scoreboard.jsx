import { useState, useEffect } from "react";

const C = {
  red:    "#ff2a2a",
  yellow: "#ffe44d",
  white:  "#ffffff",
  panel:  "rgba(6,2,24,0.85)",
  star:   "#ffe600",
  bg:     "linear-gradient(135deg, #0d0020 0%, #1c0040 22%, #0a1a50 50%, #001835 78%, #0d0020 100%)",
};

const players = [
  { name: "Birdo",    emoji: "💅", wins: [1,1,0,0,0,0] },
  { name: "The King", emoji: "👑", wins: [0,0,1,0,0,0] },
  { name: "Swanson",  emoji: "🙈", wins: [0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1] },
  { name: "Dylan",    emoji: "🐸", wins: [0,0,0,0,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,1] },
  { name: "Noah",     emoji: "🦖", wins: [0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,1] },
  { name: "Wesley",   emoji: "🍄", wins: [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1] },
  { name: "Evan",     emoji: "💰", wins: [0,0,0,0,0,0,1,0,0,0,0,0,0,1,1,0,1,1,0,0,0,1,0,1] },
  { name: "Mercy",    emoji: "🥫", wins: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0] },
  { name: "Sabrina",  emoji: "🐻", wins: [0,0,0,0,0,0,0,0,0,0] },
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
const rankColors = [C.star, "#e8e8e8", "#e8924a", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0"];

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
    label:"WINS", column:"WINS",
    value: p => p.totalWins,
    tiebreak: (a, b) => (b.winRate ?? -1) - (a.winRate ?? -1),
    display: p => p.totalWins,
  },
  played: {
    label:"GAMES PLAYED", column:"PLAYED",
    value: p => p.played,
    tiebreak: (a, b) => b.totalWins - a.totalWins,
    display: p => p.played,
  },
  rate: {
    label:"WIN RATE", column:"WIN %",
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

const font = "'Press Start 2P', monospace";
const vt   = "'VT323', monospace";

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

// ─── SHARED UI ───────────────────────────────────────────────────────────────

const panelStyle = {
  background: C.panel,
  border:`3px solid ${C.yellow}`,
  boxShadow:`0 0 0 2px ${C.red}, 0 0 30px rgba(255,228,77,0.2)`,
  borderRadius:4,
  backdropFilter:"blur(10px)",
};

const sectionTitleStyle = {
  fontFamily:font, fontSize:".65rem",
  color: C.yellow,
  textShadow:`2px 2px 0 ${C.red}, 0 0 16px rgba(255,228,77,0.45)`,
  letterSpacing:2, marginBottom:14,
};

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }

      @keyframes twinkle {
        from { opacity:.65; text-shadow: 0 0 10px #ffe600; }
        to   { opacity:1;   text-shadow: 0 0 28px #ffe600, 0 0 50px #fff9; }
      }
      @keyframes fadeDown {
        from { opacity:0; transform:translateY(-20px); }
        to   { opacity:1; transform:translateY(0); }
      }
      @keyframes rowIn {
        from { opacity:0; transform:translateX(-16px); }
        to   { opacity:1; transform:translateX(0); }
      }
      @keyframes pulse {
        0%,100% { opacity:.5;  transform:scale(1); }
        50%     { opacity:.75; transform:scale(1.06); }
      }

      .header-anim { animation: fadeDown .55s both; }
      .board-anim  { animation: fadeDown .6s .12s both; }
      .log-anim    { animation: fadeDown .6s .3s both; }
      .row-anim    { animation: rowIn .45s both; }
      .orb1 { animation: pulse 6s ease-in-out infinite; }
      .orb2 { animation: pulse 8s ease-in-out 2s infinite; }
      .orb3 { animation: pulse 7s ease-in-out 4s infinite; }

      tr:hover td { background: rgba(255,228,77,0.07) !important; }
      .player-row { cursor: pointer; }
      .player-link { color: inherit; text-decoration: none; }
      .player-link:hover, .player-link:focus-visible { text-decoration: underline; text-underline-offset: 4px; }
      .player-link:focus-visible { outline: 2px solid ${C.yellow}; outline-offset: 3px; }

      /* Every match row is the same fixed height: the winner block is one line,
         and players always sit in a 2-row grid that adds columns rather than rows,
         with long names cut off with "…". */
      .match-row {
        display: flex; align-items: center; gap: 14px;
        height: 80px;
        background: ${C.panel};
        backdrop-filter: blur(8px);
        border: 2px solid rgba(255,255,255,0.1);
        border-radius: 4px; padding: 0 14px;
        transition: border-color .2s, box-shadow .2s;
      }
      .match-row:hover {
        border-color: rgba(255,228,77,0.6);
        box-shadow: 0 0 20px rgba(255,228,77,0.2);
      }
      .match-row-winner { flex: 0 0 190px; min-width: 0; }
      .match-row-winner-name { overflow: hidden; text-overflow: ellipsis; }
      .match-row-players {
        flex: 1 1 0; min-width: 0;
        display: grid;
        grid-template-rows: repeat(2, 24px);
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 4px;
        border-left: 1px solid rgba(255,255,255,0.08); padding-left: 14px;
      }
      @media (max-width: 540px) {
        .match-row {
          flex-direction: column; align-items: stretch; justify-content: center; gap: 10px;
          height: 140px; padding: 0 12px;
        }
        .match-row-winner { flex: 0 0 auto; }
        .match-row-players {
          flex: 0 0 auto;
          border-left: none; padding-left: 0;
          border-top: 1px solid rgba(255,255,255,0.08); padding-top: 10px;
        }
      }
      .pill {
        font-family: ${vt}; font-size: 1rem; line-height: 20px; color: #8888bb;
        display: block; height: 24px; min-width: 0;
        padding: 1px 7px; border-radius: 2px;
        border: 1px solid rgba(255,255,255,0.07);
        background: rgba(255,255,255,0.03);
        text-decoration: none;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        transition: all .15s;
      }
      a.pill:hover { color: #fff; border-color: rgba(255,255,255,0.35); }
      .winner-pill {
        color: ${C.yellow} !important;
        border-color: rgba(255,228,77,0.55) !important;
        background: rgba(255,228,77,0.1) !important;
        text-shadow: 0 0 6px rgba(255,228,77,0.5);
      }
      .self-pill {
        color: #7dd4ff !important;
        border-color: rgba(125,212,255,0.5) !important;
        background: rgba(125,212,255,0.08) !important;
      }

      .sort-btn {
        font-family: ${font}; font-size: .4rem; letter-spacing: 1px;
        color: #aaaadd; background: rgba(6,2,24,0.6);
        padding: 8px 10px; border: 2px solid rgba(255,255,255,0.1); border-radius: 3px;
        cursor: pointer; transition: color .15s, border-color .15s, background .15s;
      }
      .sort-btn:hover { color: #fff; border-color: rgba(255,228,77,0.4); }
      .sort-btn:focus-visible { outline: 2px solid ${C.yellow}; outline-offset: 2px; }
      .sort-btn.active {
        color: ${C.yellow}; border-color: ${C.yellow};
        background: rgba(255,228,77,0.1);
        text-shadow: 0 0 8px rgba(255,228,77,0.5);
      }

      .nav-link {
        font-family: ${font}; font-size: .48rem; letter-spacing: 1px;
        color: #aaaadd; text-decoration: none;
        padding: 10px 14px; border: 2px solid transparent; border-radius: 3px;
        transition: color .15s, border-color .15s, background .15s;
        white-space: nowrap;
      }
      .nav-link:hover, .nav-link:focus-visible { color: #fff; border-color: rgba(255,228,77,0.4); outline: none; }
      .nav-link.active {
        color: ${C.yellow};
        border-color: ${C.yellow};
        background: rgba(255,228,77,0.1);
        text-shadow: 0 0 8px rgba(255,228,77,0.5);
      }
    `}</style>
  );
}

function Shell({ children }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      background: C.bg,
      minHeight: "100vh",
      width: "100%",
      fontFamily: font,
      color: C.white,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "24px 16px 48px",
      opacity: visible ? 1 : 0,
      transition: "opacity .35s",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* nebula orbs */}
      <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
        <div className="orb1" style={{
          position:"absolute", top:"-12%", left:"-8%",
          width:"55%", height:"55%", borderRadius:"50%",
          background:"radial-gradient(circle, rgba(150,0,255,0.22) 0%, transparent 68%)",
        }} />
        <div className="orb2" style={{
          position:"absolute", bottom:"-8%", right:"-6%",
          width:"52%", height:"52%", borderRadius:"50%",
          background:"radial-gradient(circle, rgba(0,100,255,0.2) 0%, transparent 68%)",
        }} />
        <div className="orb3" style={{
          position:"absolute", top:"40%", left:"48%",
          width:"38%", height:"38%", borderRadius:"50%",
          background:"radial-gradient(circle, rgba(255,20,80,0.12) 0%, transparent 68%)",
        }} />
      </div>

      <div style={{ position:"relative", zIndex:1, width:"100%", display:"flex", flexDirection:"column", alignItems:"center" }}>
        {children}
      </div>
    </div>
  );
}

function NavMenu({ page }) {
  const items = [
    { href:"#/",        label:"🏆 SCOREBOARD",    active: page === "home" },
    { href:"#/matches", label:"⭐ MATCH HISTORY", active: page === "matches" },
  ];
  return (
    <nav aria-label="Main menu" style={{
      width:"100%", maxWidth:620, marginBottom:28,
      display:"flex", justifyContent:"center", flexWrap:"wrap", gap:8,
      padding:6,
      background:"rgba(6,2,24,0.6)",
      border:"2px solid rgba(255,255,255,0.08)",
      borderRadius:4,
    }}>
      {items.map(it => (
        <a key={it.href} href={it.href}
           className={`nav-link${it.active ? " active" : ""}`}
           aria-current={it.active ? "page" : undefined}>
          {it.label}
        </a>
      ))}
    </nav>
  );
}

function PageHeader({ subtitle }) {
  return (
    <div className="header-anim" style={{ textAlign:"center", marginBottom:28 }}>
      <div style={{ fontSize:"1.4rem", letterSpacing:6, marginBottom:12, animation:"twinkle 1.8s infinite alternate" }}>
        ⭐ ⭐ ⭐ ⭐ ⭐
      </div>
      <h1 style={{
        fontSize:"clamp(.9rem,3vw,1.65rem)",
        color: C.yellow,
        textShadow:`3px 3px 0 ${C.red}, 6px 6px 0 #000b, 0 0 30px rgba(255,228,77,0.45)`,
        lineHeight:1.7, letterSpacing:2,
      }}>
        MARIO PARTY<br/>SCOREBOARD
      </h1>
      <div style={{
        fontFamily:vt, fontSize:"1.4rem",
        color:"#7dd4ff",
        textShadow:"0 0 14px rgba(125,212,255,0.7)",
        marginTop:12, letterSpacing:3,
      }}>
        {subtitle}
      </div>
    </div>
  );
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

// ─── MATCH TIMELINE ──────────────────────────────────────────────────────────

const LINE_X = 11;   // centre of the timeline rail, in px from the left edge
const GUTTER = 34;   // space reserved left of each row for the rail + node

// `highlight` is the name of the player whose page we're on, if any.
function MatchRow({ match: m, highlight }) {
  const won = highlight && m.winner === highlight;
  const players = [...m.players].sort((a,b) => a.name.localeCompare(b.name));
  return (
    <div className="match-row">
      {/* LEFT: winner */}
      <div className="match-row-winner">
        <div style={{
          fontFamily:font, fontSize:".38rem", color:"#7777aa", letterSpacing:1,
          display:"flex", gap:8, marginBottom:6, whiteSpace:"nowrap", overflow:"hidden",
        }}>
          <span>MATCH {m.num}</span>
          <time dateTime={m.date} style={{ color:"#7dd4ff" }}>{formatDate(m.date)}</time>
          {highlight && (
            <span style={{ color: won ? C.yellow : "#ff6b6b" }}>{won ? "WIN" : "LOSS"}</span>
          )}
        </div>
        <div style={{
          fontFamily:vt, fontSize:"1.4rem", lineHeight:1,
          color: C.yellow,
          textShadow:`1px 1px 0 ${C.red}, 0 0 10px rgba(255,228,77,0.4)`,
          whiteSpace:"nowrap",
        }} className="match-row-winner-name">
          🏆 {m.emoji}{" "}
          {m.winner === highlight
            ? m.winner.toUpperCase()
            : <a href={playerHref(m.winner)} className="player-link">{m.winner.toUpperCase()}</a>}
        </div>
      </div>

      {/* RIGHT: everyone who played */}
      <div className="match-row-players" aria-label="Players">
        {players.map(p => {
          const isW = p.name === m.winner;
          const isSelf = p.name === highlight;
          const cls = ["pill", isW ? "winner-pill" : isSelf ? "self-pill" : ""].join(" ");
          const label = <>{p.emoji} {p.name.toUpperCase()}</>;
          // Don't link a player's pill back to the page you're already on.
          return isSelf
            ? <span key={p.name} className={cls}>{label}</span>
            : <a key={p.name} href={playerHref(p.name)} className={cls}>{label}</a>;
        })}
      </div>
    </div>
  );
}

// Vertical timeline, oldest match at the top, with a marker each time the month changes.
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
    <div style={{ position:"relative" }}>
      {/* the rail */}
      <div aria-hidden="true" style={{
        position:"absolute", top:8, bottom:8, left:LINE_X - 1.5, width:3,
        background:`linear-gradient(${C.yellow}, ${C.red})`,
        opacity:.55, borderRadius:2,
      }} />
      <ol style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:10 }}>

      {items.map(it => {
        if (it.kind === "month") {
          return (
            <li key={it.key} style={{ position:"relative", paddingLeft:GUTTER, marginTop:6 }}>
              <span aria-hidden="true" style={{
                position:"absolute", left:LINE_X - 6, top:"50%",
                width:12, height:12, marginTop:-6,
                background:C.red, border:`2px solid ${C.yellow}`,
                transform:"rotate(45deg)",
              }} />
              <span style={{
                fontFamily:font, fontSize:".45rem", letterSpacing:2,
                color:"#7dd4ff", textShadow:"0 0 10px rgba(125,212,255,0.6)",
              }}>{formatMonth(it.date)}</span>
            </li>
          );
        }
        const m = it.match;
        const dim = highlight && m.winner !== highlight;
        return (
          <li key={it.key} style={{ position:"relative", paddingLeft:GUTTER }}>
            {/* node on the rail, lined up with the row's centre */}
            <span aria-hidden="true" style={{
              position:"absolute", left:LINE_X - 7, top:"50%",
              width:14, height:14, marginTop:-7, borderRadius:"50%",
              background: dim ? "#1a1240" : C.yellow,
              border:`2px solid ${dim ? "#7777aa" : C.red}`,
              boxShadow: dim ? "none" : "0 0 10px rgba(255,228,77,0.6)",
            }} />
            {/* connector from node to row */}
            <span aria-hidden="true" style={{
              position:"absolute", left:LINE_X + 7, width:GUTTER - LINE_X - 7, top:"50%",
              height:2, marginTop:-1,
              background: dim ? "rgba(119,119,170,0.4)" : "rgba(255,228,77,0.5)",
            }} />
            <MatchRow match={m} highlight={highlight} />
          </li>
        );
      })}
      </ol>
    </div>
  );
}

function EmptyNote({ children }) {
  return (
    <div style={{
      ...panelStyle, border:"2px solid rgba(255,255,255,0.1)", boxShadow:"none",
      padding:"20px 16px", textAlign:"center",
      fontFamily:vt, fontSize:"1.3rem", color:"#8888bb", letterSpacing:1,
    }}>
      {children}
    </div>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function SortControl({ sortKey, onChange }) {
  return (
    <div role="group" aria-label="Sort scoreboard by" style={{
      width:"100%", maxWidth:620, marginBottom:12,
      display:"flex", alignItems:"center", justifyContent:"flex-end", flexWrap:"wrap", gap:6,
    }}>
      <span style={{ fontFamily:font, fontSize:".4rem", color:"#7777aa", letterSpacing:1, marginRight:4 }}>
        SORT BY
      </span>
      {Object.entries(SORTS).map(([key, s]) => (
        <button key={key} type="button"
          className={`sort-btn${key === sortKey ? " active" : ""}`}
          aria-pressed={key === sortKey}
          onClick={() => onChange(key)}>
          {s.label}
        </button>
      ))}
    </div>
  );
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
      <div className="board-anim" style={{
        width:"100%", maxWidth:620,
        background: C.panel,
        border:`3px solid ${C.yellow}`,
        boxShadow:`0 0 0 2px ${C.red}, 0 0 40px rgba(255,228,77,0.2), 8px 8px 0 #000c`,
        borderRadius:4, overflow:"hidden",
        marginBottom:28,
        backdropFilter:"blur(10px)",
      }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"linear-gradient(90deg, #bb0000, #ff2a2a)" }}>
              {["#","PLAYER",sort.column].map((h, i) => (
                <th key={i} style={{
                  fontFamily:font, fontSize:".5rem", color:"#fff",
                  textShadow:"1px 1px 0 #0008",
                  padding:"13px 10px", letterSpacing:1, whiteSpace:"nowrap",
                  borderBottom:`3px solid ${C.yellow}`,
                  textAlign: i === 1 ? "left" : "center",
                  paddingLeft: i === 1 ? 20 : undefined,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ranked.map((p, i) => {
              const empty = p.score <= 0;
              const isTop = p.rank === 0 && !empty;
              return (
                <tr key={p.name} className="row-anim player-row"
                  onClick={() => { window.location.hash = playerHref(p.name); }}
                  style={{
                    animationDelay:`${.18 + i*.08}s`,
                    borderBottom:"2px solid rgba(255,255,255,0.06)",
                    background: isTop ? "rgba(255,228,77,0.1)" : "transparent",
                    transition:"background .2s",
                  }}>
                  <td style={{
                    fontFamily:font, fontSize:".55rem",
                    color: rankColors[p.rank],
                    textShadow: p.rank===0 ? `0 0 10px ${C.star}, 0 0 22px ${C.star}` : p.rank===1 ? "0 0 6px #ddd" : "none",
                    padding:"14px 10px", textAlign:"center", width:54,
                  }}>{p.score < 0 ? "—" : rankLabels[p.rank]}</td>

                  <td style={{ padding:"14px 10px 14px 20px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <span style={{ fontSize:"1.5rem", lineHeight:1 }}>{p.emoji}</span>
                      {/* A real link so the row is reachable by keyboard and can open in a new tab. */}
                      <a href={playerHref(p.name)} className="player-link"
                        onClick={e => e.stopPropagation()}
                        style={{
                          fontFamily:font, fontSize:".58rem",
                          color:"#ffffff",
                          textShadow: isTop
                            ? "0 0 10px rgba(255,228,77,0.6), 0 1px 3px #000a"
                            : "0 1px 4px #000b",
                        }}>
                        {p.name.toUpperCase()}
                      </a>
                    </div>
                  </td>

                  <td style={{ textAlign:"center", padding:"14px 10px" }}>
                    <span style={{
                      fontFamily:font, fontSize:".82rem",
                      color: empty ? "#2e2e50" : C.yellow,
                      textShadow: empty ? "none" : `2px 2px 0 ${C.red}, 0 0 14px rgba(255,228,77,0.55)`,
                    }}>{sort.display(p)}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* LAST WINNER */}
      <div className="log-anim" style={{
        ...panelStyle,
        width:"100%", maxWidth:620,
        padding:"20px 24px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        gap:16,
      }}>
        <div>
          <div style={{
            fontFamily:font, fontSize:".42rem",
            color:"#7777aa", letterSpacing:1, marginBottom:10,
          }}>
            🏆 LAST WINNER — MATCH {last.num} · {formatDate(last.date)}
          </div>
          <div style={{
            fontFamily:font, fontSize:"clamp(.7rem,2.5vw,1rem)",
            color: C.yellow,
            textShadow:`2px 2px 0 ${C.red}, 0 0 16px rgba(255,228,77,0.5)`,
            display:"flex", alignItems:"center", gap:14,
          }}>
            <span style={{ fontSize:"2.5rem", lineHeight:1 }}>{last.emoji}</span>
            <a href={playerHref(last.winner)} className="player-link">{last.winner.toUpperCase()}</a>
          </div>
        </div>
        <div style={{
          fontFamily:vt, fontSize:"4rem",
          lineHeight:1, opacity:.15,
        }}>🏆</div>
      </div>
    </>
  );
}

function MatchHistoryPage() {
  return (
    <>
      <PageHeader subtitle={`${matches.length} MATCHES PLAYED`} />
      <NavMenu page="matches" />
      <div className="log-anim" style={{ width:"100%", maxWidth:620 }}>
        <h2 style={sectionTitleStyle}>⭐ MATCH HISTORY</h2>
        <MatchTimeline list={matches} />
      </div>
    </>
  );
}

function StatBox({ label, value }) {
  return (
    <div style={{
      flex:"1 1 0", minWidth:110,
      background:"rgba(255,255,255,0.03)",
      border:"1px solid rgba(255,255,255,0.08)",
      borderRadius:3, padding:"12px 10px", textAlign:"center",
    }}>
      <div style={{
        fontFamily:font, fontSize:".9rem", color:C.yellow,
        textShadow:`2px 2px 0 ${C.red}, 0 0 12px rgba(255,228,77,0.45)`,
      }}>{value}</div>
      <div style={{ fontFamily:font, fontSize:".38rem", color:"#7777aa", letterSpacing:1, marginTop:10 }}>
        {label}
      </div>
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
        <div style={{ width:"100%", maxWidth:620 }}>
          <EmptyNote>NO PLAYER NAMED “{name.toUpperCase()}”. PICK ONE FROM THE SCOREBOARD.</EmptyNote>
        </div>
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

      <div style={{ width:"100%", maxWidth:620, display:"flex", flexDirection:"column", gap:28 }}>

        <a href="#/" className="nav-link" style={{ alignSelf:"flex-start", padding:"6px 0" }}>
          ◀ BACK TO SCOREBOARD
        </a>

        {/* PLAYER CARD: name + emoji */}
        <section className="board-anim" aria-label="Player" style={{
          ...panelStyle,
          boxShadow:`0 0 0 2px ${C.red}, 0 0 40px rgba(255,228,77,0.2), 8px 8px 0 #000c`,
          padding:"24px",
          display:"flex", flexDirection:"column", gap:20,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            <div style={{
              fontSize:"4rem", lineHeight:1,
              width:96, height:96, flexShrink:0,
              display:"flex", alignItems:"center", justifyContent:"center",
              background:"rgba(255,228,77,0.08)",
              border:`2px solid rgba(255,228,77,0.4)`,
              borderRadius:4,
            }}>{player.emoji}</div>
            <div style={{ minWidth:0 }}>
              <div style={{ fontFamily:font, fontSize:".42rem", color:"#7777aa", letterSpacing:1, marginBottom:12 }}>
                PLAYER
              </div>
              <h2 style={{
                fontFamily:font, fontSize:"clamp(.85rem,3vw,1.3rem)",
                color:C.yellow, lineHeight:1.5, wordBreak:"break-word",
                textShadow:`2px 2px 0 ${C.red}, 0 0 18px rgba(255,228,77,0.5)`,
              }}>
                {player.name.toUpperCase()}
              </h2>
            </div>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
            <StatBox label="RANK"     value={rankLabel} />
            <StatBox label="WINS"     value={won.length} />
            <StatBox label="PLAYED"   value={played.length} />
            <StatBox label="WIN RATE" value={`${winRate}%`} />
          </div>
        </section>

        {/* MATCHES WON */}
        <section className="log-anim">
          <h2 style={sectionTitleStyle}>🏆 MATCHES WON ({won.length})</h2>
          {won.length
            ? <MatchTimeline list={won} highlight={name} />
            : <EmptyNote>NO WINS YET. NEXT GAME FOR SURE.</EmptyNote>}
        </section>

        {/* MATCH HISTORY */}
        <section className="log-anim">
          <h2 style={sectionTitleStyle}>⭐ MATCH HISTORY ({played.length})</h2>
          {played.length
            ? <MatchTimeline list={played} highlight={name} />
            : <EmptyNote>NO MATCHES PLAYED YET.</EmptyNote>}
        </section>
      </div>
    </>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const route = useRoute();
  // Lives here (not in HomePage) so the chosen sort survives visiting a player and coming back.
  const [sortKey, setSortKey] = useState("wins");
  return (
    <>
      <GlobalStyles />
      <Shell>
        {route.page === "player"  && <PlayerPage key={route.name} name={route.name} />}
        {route.page === "matches" && <MatchHistoryPage />}
        {route.page === "home"    && <HomePage sortKey={sortKey} onSortChange={setSortKey} />}
      </Shell>
    </>
  );
}

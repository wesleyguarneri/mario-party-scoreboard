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
  { num: 1, winner: "Birdo",    emoji: "💅", players: [{ name:"Wesley", emoji:"🍄" }, { name:"Noah", emoji:"🦖" }, { name:"Evan", emoji:"💰" }, { name:"Birdo", emoji:"💅" }] },
  { num: 2, winner: "Birdo",    emoji: "💅", players: [{ name:"Birdo", emoji:"💅" }, { name:"Evan", emoji:"💰" }, { name:"Wesley", emoji:"🍄" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 3, winner: "The King", emoji: "👑", players: [{ name:"Evan", emoji:"💰" }, { name:"Wesley", emoji:"🍄" }, { name:"The King", emoji:"👑" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 4, winner: "Swanson",  emoji: "🙈", players: [{ name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 5, winner: "Dylan",    emoji: "🐸", players: [{ name:"Birdo", emoji:"💅" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Dylan", emoji:"🐸" }] },
  { num: 6, winner: "Noah",     emoji: "🦖", players: [{ name:"Birdo", emoji:"💅" }, { name:"Wesley", emoji:"🍄" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 7, winner: "Dylan",    emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 8, winner: "Dylan",    emoji: "🐸", players: [{ name:"Birdo", emoji:"💅" }, { name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 9, winner: "Evan",     emoji: "💰", players: [{ name:"Birdo", emoji:"💅" }, { name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 10, winner: "Wesley",  emoji: "🍄", players: [{ name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 11, winner: "Noah",    emoji: "🦖", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 12, winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Noah", emoji:"🦖" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 13, winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 14, winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Sabrina", emoji:"🐻" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 15, winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 16, winner: "Noah",    emoji: "🦖", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 17, winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 18, winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 19, winner: "Noah",    emoji: "🦖", players: [{ name:"Birdo", emoji:"💅" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }] },
  { num: 20, winner: "Dylan",   emoji: "🐸", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }] },
  { num: 21, winner: "Swanson", emoji: "🙈", players: [{ name:"Evan", emoji:"💰" }, { name:"Mercy", emoji:"🥫" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 22, winner: "Evan",    emoji: "💰", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 23, winner: "Wesley",  emoji: "🍄", players: [{ name:"Evan", emoji:"💰" }, { name:"Noah", emoji:"🦖" }, { name:"Swanson", emoji:"🙈" }, { name:"Wesley", emoji:"🍄" }] },
  { num: 24, winner: "Evan",    emoji: "💰", players: [{ name:"Dylan", emoji:"🐸" }, { name:"Evan", emoji:"💰" }, { name:"Mercy", emoji:"🥫" }, { name:"Wesley", emoji:"🍄" }] },
];

const rankLabels = ["1ST","2ND","3RD","4TH","5TH","6TH","7TH","8TH","9TH","10TH"];
const rankColors = [C.star, "#e8e8e8", "#e8924a", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0", "#c0c0c0"];

const sorted = [...players].sort((a, b) =>
  b.wins.reduce((s,v)=>s+v,0) - a.wins.reduce((s,v)=>s+v,0)
);

const rankedPlayers = sorted.map((p, i, arr) => {
  const myWins = p.wins.reduce((s,v)=>s+v,0);
  const rank = arr.findIndex(q => q.wins.reduce((s,v)=>s+v,0) === myWins);
  return { ...p, rank, total: myWins };
});

const font = "'Press Start 2P', monospace";
const vt   = "'VT323', monospace";

export default function App() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 50); }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes twinkle {
          from { opacity:.65; text-shadow: 0 0 10px #ffe600; }
          to   { opacity:1;   text-shadow: 0 0 28px #ffe600, 0 0 50px #fff9; }
        }
        @keyframes blink { 50% { opacity:0; } }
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
        .match-card:hover {
          border-color: rgba(255,228,77,0.6) !important;
          box-shadow: 0 0 20px rgba(255,228,77,0.2) !important;
        }
        .winner-pill {
          color: ${C.yellow} !important;
          border-color: rgba(255,228,77,0.55) !important;
          background: rgba(255,228,77,0.1) !important;
          text-shadow: 0 0 6px rgba(255,228,77,0.5);
        }
      `}</style>

      <div style={{
        background: C.bg,
        minHeight: "100vh",
        width: "100%",
        fontFamily: font,
        color: C.white,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "32px 16px 48px",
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

          {/* HEADER */}
          <div className="header-anim" style={{ textAlign:"center", marginBottom:36 }}>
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
              24 MATCHES PLAYED
            </div>
          </div>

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
                  {["#","PLAYER","WINS"].map((h, i) => (
                    <th key={h} style={{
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
                {rankedPlayers.map((p, i) => {
                  const total = p.total;
                  const isTop = p.rank === 0 && total > 0;
                  return (
                    <tr key={p.name} className="row-anim" style={{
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
                      }}>{rankLabels[p.rank]}</td>

                      <td style={{ padding:"14px 10px 14px 20px" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                          <span style={{ fontSize:"1.5rem", lineHeight:1 }}>{p.emoji}</span>
                          <span style={{
                            fontFamily:font, fontSize:".58rem",
                            color:"#ffffff",
                            textShadow: isTop
                              ? "0 0 10px rgba(255,228,77,0.6), 0 1px 3px #000a"
                              : "0 1px 4px #000b",
                          }}>
                            {p.name.toUpperCase()}
                          </span>
                        </div>
                      </td>

                      <td style={{ textAlign:"center", padding:"14px 10px" }}>
                        <span style={{
                          fontFamily:font, fontSize:".82rem",
                          color: total === 0 ? "#2e2e50" : C.yellow,
                          textShadow: total === 0 ? "none" : `2px 2px 0 ${C.red}, 0 0 14px rgba(255,228,77,0.55)`,
                        }}>{total}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* LAST WINNER */}
          {(() => {
            const last = matches[matches.length - 1];
            return (
              <div className="log-anim" style={{
                width:"100%", maxWidth:620,
                marginBottom:28,
                background: C.panel,
                backdropFilter:"blur(10px)",
                border:`3px solid ${C.yellow}`,
                boxShadow:`0 0 0 2px ${C.red}, 0 0 30px rgba(255,228,77,0.2)`,
                borderRadius:4,
                padding:"20px 24px",
                display:"flex", alignItems:"center", justifyContent:"space-between",
                gap:16,
              }}>
                <div>
                  <div style={{
                    fontFamily:font, fontSize:".42rem",
                    color:"#7777aa", letterSpacing:1, marginBottom:10,
                  }}>
                    🏆 LAST WINNER — MATCH {last.num}
                  </div>
                  <div style={{
                    fontFamily:font, fontSize:"clamp(.7rem,2.5vw,1rem)",
                    color: C.yellow,
                    textShadow:`2px 2px 0 ${C.red}, 0 0 16px rgba(255,228,77,0.5)`,
                    display:"flex", alignItems:"center", gap:14,
                  }}>
                    <span style={{ fontSize:"2.5rem", lineHeight:1 }}>{last.emoji}</span>
                    {last.winner.toUpperCase()}
                  </div>
                </div>
                <div style={{
                  fontFamily:"'VT323', monospace", fontSize:"4rem",
                  lineHeight:1, opacity:.15,
                }}>🏆</div>
              </div>
            );
          })()}

          {/* MATCH HISTORY */}
          <div className="log-anim" style={{ width:"100%", maxWidth:620 }}>
            <div style={{
              fontFamily:font, fontSize:".65rem",
              color: C.yellow,
              textShadow:`2px 2px 0 ${C.red}, 0 0 16px rgba(255,228,77,0.45)`,
              letterSpacing:2, marginBottom:14,
            }}>⭐ MATCH HISTORY</div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:12 }}>
              {matches.map(m => (
                <div key={m.num} className="match-card" style={{
                  background: C.panel,
                  backdropFilter:"blur(8px)",
                  border:"2px solid rgba(255,255,255,0.1)",
                  borderRadius:4, padding:"14px 16px",
                  display:"flex", flexDirection:"column", gap:8,
                  transition:"border-color .2s, box-shadow .2s",
                }}>
                  <div style={{
                    fontFamily:font, fontSize:".42rem",
                    color:"#7777aa", letterSpacing:1,
                    borderBottom:"1px solid rgba(255,255,255,0.07)", paddingBottom:7,
                  }}>
                    MATCH {m.num}
                  </div>
                  <div style={{
                    fontFamily:vt, fontSize:"1.4rem",
                    color: C.yellow,
                    textShadow:`1px 1px 0 ${C.red}, 0 0 10px rgba(255,228,77,0.4)`,
                    display:"flex", alignItems:"center", gap:8,
                  }}>
                    🏆 {m.emoji} {m.winner.toUpperCase()}
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:2 }}>
                    {[...m.players].sort((a,b) => a.name.localeCompare(b.name)).map(p => {
                      const isW = p.name === m.winner;
                      return (
                        <div key={p.name} className={isW ? "winner-pill" : ""} style={{
                          fontFamily:vt, fontSize:"1rem",
                          color:"#8888bb",
                          display:"flex", alignItems:"center", gap:3,
                          padding:"2px 7px",
                          border:"1px solid rgba(255,255,255,0.07)",
                          borderRadius:2,
                          background:"rgba(255,255,255,0.03)",
                          transition:"all .15s",
                        }}>
                          {p.emoji} {p.name.toUpperCase()}{isW ? " 🏆" : ""}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div style={{
            marginTop:40, fontFamily:vt, fontSize:"1.05rem",
            color:"rgba(255,228,77,0.3)", letterSpacing:3,
            animation:"blink 1.1s step-end infinite",
          }}>
            INSERT COIN TO CONTINUE
          </div>

        </div>
      </div>
    </>
  );
}

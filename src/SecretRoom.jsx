import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import SamuelSprite from "./SamuelSprite.jsx";

export function SecretDoor({ unlocked, unlocking }) {
  return <div className={`secret-door ${unlocked ? "is-unlocked" : "is-locked"} ${unlocking ? "is-unlocking" : ""}`} aria-hidden="true">
    <span className="secret-door-sign">RESERVADO</span>
    <div className="secret-door-light"/>
    <div className="secret-door-frame"><div className="secret-door-leaf"><i/><b>♡</b></div><span className="secret-door-lock">🔒</span></div>
    <span className="secret-door-mat"/>
    {unlocking && <span className="door-unlock-caption">Um novo caminho se abriu…</span>}
  </div>;
}

export function SecretCorridor({ song, near, arrived }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const player = audio.current;
    player.volume = .1;
    player.play().then(() => setPlaying(true)).catch(() => {});
    return () => player.pause();
  }, []);
  return <>
    <svg className="room-art" viewBox="0 0 1200 700" aria-hidden="true" shapeRendering="crispEdges">
      <defs>
        <linearGradient id="corridor-wall" x2="0" y2="1"><stop stopColor="#191328"/><stop offset="1" stopColor="#41273f"/></linearGradient>
        <linearGradient id="corridor-floor" x2="0" y2="1"><stop stopColor="#433048"/><stop offset="1" stopColor="#211726"/></linearGradient>
        <radialGradient id="corridor-glow"><stop stopColor="#ffcf9b" stopOpacity=".32"/><stop offset="1" stopColor="#ffcf9b" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#corridor-wall)"/>
      <rect y="460" width="1200" height="240" fill="url(#corridor-floor)"/>
      <path d="M0 455H1200M0 465H1200M0 60H1200" stroke="#b7888e" strokeWidth="3"/>
      {[240, 420, 600, 780, 960].map((x, i) => <g key={x}>
        <path d={`M${x - 70} 160H${x + 70}V430H${x - 70}Z`} fill="none" stroke="#69445e" strokeWidth="3"/>
        <ellipse cx={x} cy="284" rx="102" ry="150" fill="url(#corridor-glow)"/>
        <path d={`M${x - 10} 270H${x + 10}V297H${x - 10}Z`} fill="#f4d2a6"/><path d={`M${x} 297V318M${x - 10} 318H${x + 10}`} stroke="#d6a377" strokeWidth="4"/>
        <text x={x} y="390" textAnchor="middle" fill="#bf93ab" fontSize="17">{["✦", "♡", "✦", "♡", "✦"][i]}</text>
      </g>)}
      <path d="M35 300H145V593H35Z" fill="#150e20" stroke="#bf9297" strokeWidth="5"/><path d="M43 308H137V585H43Z" fill="#5e3456"/><circle cx="121" cy="450" r="4" fill="#edc894"/>
      <text x="90" y="282" textAnchor="middle" fill="#e6c7c9" fontFamily="monospace" fontSize="13">← SALÃO</text>
      <path d="M160 523H1080L1160 674H95Z" fill="#6c3157" stroke="#d5aa87" strokeWidth="4"/><path d="M180 535H1060L1115 660H137Z" fill="none" stroke="#ab6485" strokeWidth="2"/>
      <ellipse cx="980" cy="522" rx="150" ry="170" fill="url(#corridor-glow)"/>
      {[230, 350, 470, 590, 710, 830, 950].map((x, i) => <g key={x}><path d={`M${x} 605H${x + 5}V617H${x}Z`} fill="#fff0c3"/><circle cx={x + 2} cy="602" r="3" fill="#ffc990"/><path d={`M${x + 15} ${557 + i % 2 * 7}l5 -3 4 3 -5 4Z`} fill="#d4789d"/></g>)}
      <text x="740" y="115" textAnchor="middle" fill="#ebc7d4" fontFamily="monospace" fontSize="19" letterSpacing="4">SÓ NÓS DOIS</text>
      <g className="corridor-memory corridor-memory-left">
        <rect x="115" y="115" width="118" height="150" fill="#160e20" stroke="#d5aa87" strokeWidth="7"/>
        <image href="/memoria-foto-04.jpeg" x="123" y="123" width="102" height="134" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <g className="corridor-memory corridor-memory-center">
        <rect x="541" y="145" width="118" height="150" fill="#160e20" stroke="#d5aa87" strokeWidth="7"/>
        <image href="/secret-horton.png" x="549" y="153" width="102" height="134" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <g className="corridor-memory corridor-memory-right">
        <rect x="967" y="115" width="118" height="150" fill="#160e20" stroke="#d5aa87" strokeWidth="7"/>
        <image href="/secret-us.jpeg" x="975" y="123" width="102" height="134" preserveAspectRatio="xMidYMid slice"/>
      </g>
      <g className="corridor-poster">
        <rect x="748" y="150" width="124" height="171" fill="#160e20" stroke="#cba3cb" strokeWidth="7"/>
        <rect x="757" y="159" width="106" height="153" fill="#301a38" stroke="#e4bd8c" strokeWidth="2"/>
        <path d="M770 280Q810 250 850 280V302H770Z" fill="#641e52"/>
        <path d="M797 188Q822 170 841 189L842 219Q830 237 811 225L801 212Z" fill="#e9daca" stroke="#f3d2a0" strokeWidth="3"/>
        <path d="M824 185Q841 189 841 211L832 219 823 212Z" fill="#24182c"/>
        <path d="M798 226 812 218 824 226 835 218 849 230 846 275H790Z" fill="#7b2c6b" stroke="#e5b2d2" strokeWidth="2"/>
        <path d="M800 226 785 246M846 228 856 248" stroke="#ead6c0" strokeWidth="5"/>
        <text x="810" y="170" textAnchor="middle" fill="#f3d5a6" fontSize="9" fontFamily="monospace">O FANTASMA</text>
        <text x="810" y="295" textAnchor="middle" fill="#f3d5a6" fontSize="8" fontFamily="monospace">DA ÓPERA</text>
      </g>
    </svg>
    <div className="corridor-partner" style={{ left: "82%", top: "84%" }}><SamuelSprite animation={arrived ? "idle" : near ? "waving" : "waiting"}/><span>SAMUEL</span>{(near || arrived) && <div className="partner-whisper">{arrived ? "Ester… quer namorar comigo? ♡" : "Ester, vem cá…"}</div>}</div>
    <audio ref={audio} src={song.src} loop preload="none"/>
    {createPortal(<button className="corridor-music" aria-pressed={playing} onClick={() => {
      if (playing) { audio.current.pause(); setPlaying(false); }
      else audio.current.play().then(() => setPlaying(true)).catch(() => {});
    }}>{playing ? "Pausar trilha" : "Ouvir trilha"}</button>, document.body)}
  </>;
}

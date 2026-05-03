// placeholders.jsx — industrial product placeholders rendered as SVG schematics
// Used in lieu of real product photography.

const PHColors = () => ({
  bg1: "var(--metal-2)",
  bg2: "var(--metal-1)",
  line: "rgba(255,255,255,.18)",
  lineStrong: "rgba(255,255,255,.32)",
  accent: "var(--accent)"
});

// Main hero schematic — front view of tablet coater (chamber-type)
const TabletCoaterSchematic = ({ label = "TABLET COATER · TC-300", view = "front", showCallouts = false }) => {
  return (
    <div className="ph" style={{ aspectRatio: "4/3", borderRadius: "var(--r-md)", width: "100%" }}>
      <svg viewBox="0 0 800 600" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style={{ display: "block" }}>
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,.06)"/>
            <stop offset="1" stopColor="rgba(0,0,0,.18)"/>
          </linearGradient>
          <linearGradient id="drum" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4A5663"/>
            <stop offset=".5" stopColor="#2C3540"/>
            <stop offset="1" stopColor="#1A2028"/>
          </linearGradient>
          <pattern id="perf" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="1.4" fill="rgba(255,255,255,.16)"/>
          </pattern>
        </defs>

        {/* main cabinet */}
        <rect x="80" y="80" width="640" height="460" rx="6" fill="url(#metal)" stroke="rgba(255,255,255,.18)"/>
        {/* top vent */}
        <rect x="100" y="96" width="600" height="16" fill="rgba(0,0,0,.25)"/>
        <g stroke="rgba(255,255,255,.1)">
          {Array.from({length:30}).map((_,i)=> <line key={i} x1={104 + i*20} y1="96" x2={104 + i*20} y2="112" />)}
        </g>

        {/* viewing window with drum */}
        <rect x="160" y="160" width="380" height="320" rx="4" fill="rgba(0,0,0,.45)" stroke="rgba(255,255,255,.22)"/>
        <rect x="170" y="170" width="360" height="300" rx="3" fill="#0E141B"/>
        {/* drum */}
        <ellipse cx="350" cy="320" rx="160" ry="120" fill="url(#drum)" stroke="rgba(255,255,255,.18)"/>
        <ellipse cx="350" cy="320" rx="160" ry="120" fill="url(#perf)"/>
        {/* drum center axis */}
        <circle cx="350" cy="320" r="14" fill="#1B2530" stroke="rgba(255,255,255,.32)"/>
        <circle cx="350" cy="320" r="3" fill="var(--accent)"/>
        {/* spray bar */}
        <line x1="220" y1="290" x2="480" y2="290" stroke="rgba(255,255,255,.4)" strokeWidth="3"/>
        <g fill="var(--accent)">
          {[260, 310, 360, 410, 460].map(x => <circle key={x} cx={x} cy="294" r="2.4"/>)}
        </g>
        {/* tablets at bottom of drum */}
        <g fill="rgba(255,255,255,.55)">
          {Array.from({length:18}).map((_,i)=>{
            const x = 230 + (i % 9) * 30 + (Math.floor(i/9) * 15);
            const y = 400 + Math.floor(i/9) * 12;
            return <ellipse key={i} cx={x} cy={y} rx="6" ry="3"/>;
          })}
        </g>

        {/* control panel right side */}
        <rect x="570" y="160" width="130" height="320" rx="4" fill="rgba(0,0,0,.3)" stroke="rgba(255,255,255,.18)"/>
        {/* HMI screen */}
        <rect x="582" y="174" width="106" height="80" rx="3" fill="#06121C" stroke="rgba(255,255,255,.2)"/>
        <rect x="588" y="182" width="40" height="3" fill="var(--accent)"/>
        <rect x="588" y="190" width="60" height="2" fill="rgba(255,255,255,.4)"/>
        <rect x="588" y="196" width="50" height="2" fill="rgba(255,255,255,.25)"/>
        {/* mini gauge */}
        <circle cx="660" cy="220" r="14" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1"/>
        <line x1="660" y1="220" x2="668" y2="214" stroke="var(--accent)" strokeWidth="1.5"/>
        {/* buttons */}
        {[280, 314, 348, 382].map((y,i)=>(
          <circle key={i} cx="635" cy={y} r="9" fill={i===0?"#22C55E":i===1?"#F0B429":i===2?"#EF4444":"rgba(255,255,255,.18)"} stroke="rgba(255,255,255,.25)"/>
        ))}
        {/* legend strips */}
        {[420, 440, 460].map((y,i)=>(
          <rect key={y} x="585" y={y} width="100" height="2" fill="rgba(255,255,255,.18)"/>
        ))}

        {/* feet */}
        <rect x="120" y="540" width="40" height="20" fill="#0a0e13"/>
        <rect x="640" y="540" width="40" height="20" fill="#0a0e13"/>

        {/* corner brackets */}
        <g stroke="rgba(255,255,255,.4)" strokeWidth="1.2" fill="none">
          <path d="M40 40 L40 80 M40 40 L80 40"/>
          <path d="M760 40 L760 80 M760 40 L720 40"/>
          <path d="M40 560 L40 520 M40 560 L80 560"/>
          <path d="M760 560 L760 520 M760 560 L720 560"/>
        </g>

        {showCallouts && (
          <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="rgba(255,255,255,.7)" letterSpacing="0.1em">
            <line x1="350" y1="180" x2="350" y2="80" stroke="rgba(255,255,255,.3)" strokeDasharray="2,3"/>
            <text x="356" y="76">A · TAMBOR PERFORADO</text>
            <line x1="220" y1="290" x2="120" y2="240" stroke="rgba(255,255,255,.3)" strokeDasharray="2,3"/>
            <text x="60" y="232">B · BARRA DE ASPERSIÓN</text>
            <line x1="635" y1="220" x2="740" y2="180" stroke="rgba(255,255,255,.3)" strokeDasharray="2,3"/>
            <text x="660" y="172">C · HMI</text>
            <line x1="688" y1="450" x2="760" y2="490" stroke="rgba(255,255,255,.3)" strokeDasharray="2,3"/>
            <text x="688" y="510">D · AIRE INTEGRADO</text>
          </g>
        )}
      </svg>
      <span className="ph-label">{label}</span>
      <span className="ph-corner">{view.toUpperCase()}</span>
    </div>
  );
};

// Detail-shot placeholder (drum, panel, spray, etc.)
const DetailPlaceholder = ({ label, sub, kind = "drum" }) => {
  return (
    <div className="ph" style={{ aspectRatio: "4/3", borderRadius: "var(--r-md)", width: "100%" }}>
      <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        {kind === "drum" && (
          <>
            <ellipse cx="200" cy="150" rx="120" ry="90" fill="url(#metal)" stroke="rgba(255,255,255,.2)"/>
            <ellipse cx="200" cy="150" rx="120" ry="90" fill="url(#perf)"/>
            <circle cx="200" cy="150" r="10" fill="var(--accent)"/>
          </>
        )}
        {kind === "panel" && (
          <>
            <rect x="80" y="60" width="240" height="180" rx="6" fill="rgba(0,0,0,.4)" stroke="rgba(255,255,255,.2)"/>
            <rect x="96" y="76" width="208" height="80" rx="3" fill="#06121C"/>
            <rect x="106" y="86" width="60" height="4" fill="var(--accent)"/>
            <rect x="106" y="96" width="120" height="3" fill="rgba(255,255,255,.4)"/>
            <rect x="106" y="104" width="90" height="3" fill="rgba(255,255,255,.25)"/>
            <rect x="106" y="112" width="160" height="3" fill="rgba(255,255,255,.18)"/>
            {[0,1,2,3,4].map(i => <circle key={i} cx={110 + i*42} cy="190" r="14" fill={i===0?"#22C55E":i===2?"#F0B429":"rgba(255,255,255,.15)"} stroke="rgba(255,255,255,.25)"/>)}
          </>
        )}
        {kind === "spray" && (
          <>
            <line x1="60" y1="100" x2="340" y2="100" stroke="rgba(255,255,255,.4)" strokeWidth="4"/>
            <rect x="40" y="92" width="20" height="16" fill="rgba(255,255,255,.15)" stroke="rgba(255,255,255,.3)"/>
            <rect x="340" y="92" width="20" height="16" fill="rgba(255,255,255,.15)" stroke="rgba(255,255,255,.3)"/>
            {[100,150,200,250,300].map(x => (
              <g key={x}>
                <circle cx={x} cy="100" r="4" fill="var(--accent)"/>
                <path d={`M${x} 110 L${x-20} 220 L${x+20} 220 Z`} fill="var(--accent)" opacity=".15"/>
                <line x1={x} y1="110" x2={x-12} y2="200" stroke="var(--accent)" opacity=".5"/>
                <line x1={x} y1="110" x2={x+12} y2="200" stroke="var(--accent)" opacity=".5"/>
              </g>
            ))}
          </>
        )}
        {kind === "tablets" && (
          <g fill="rgba(255,255,255,.65)">
            {Array.from({length:60}).map((_,i)=>{
              const x = 40 + (i % 12) * 28 + ((Math.floor(i/12)) * 14);
              const y = 60 + Math.floor(i/12) * 38;
              return <ellipse key={i} cx={x} cy={y} rx="10" ry="5" stroke="rgba(255,255,255,.3)"/>;
            })}
          </g>
        )}
        {kind === "duct" && (
          <>
            <rect x="60" y="80" width="280" height="60" fill="url(#metal)" stroke="rgba(255,255,255,.2)"/>
            <rect x="60" y="160" width="280" height="60" fill="url(#metal)" stroke="rgba(255,255,255,.2)"/>
            <line x1="60" y1="110" x2="340" y2="110" stroke="rgba(255,255,255,.15)"/>
            <line x1="60" y1="190" x2="340" y2="190" stroke="rgba(255,255,255,.15)"/>
            <circle cx="100" cy="110" r="8" fill="var(--accent)" opacity=".7"/>
            <circle cx="300" cy="190" r="8" fill="var(--accent)" opacity=".7"/>
            <text x="110" y="113" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(255,255,255,.6)">INTAKE</text>
            <text x="240" y="193" fontFamily="JetBrains Mono" fontSize="9" fill="rgba(255,255,255,.6)">EXHAUST</text>
          </>
        )}
        {kind === "dim" && (
          <>
            <rect x="80" y="80" width="240" height="160" fill="url(#metal)" stroke="rgba(255,255,255,.3)"/>
            <line x1="80" y1="60" x2="320" y2="60" stroke="rgba(255,255,255,.5)"/>
            <line x1="80" y1="55" x2="80" y2="65" stroke="rgba(255,255,255,.5)"/>
            <line x1="320" y1="55" x2="320" y2="65" stroke="rgba(255,255,255,.5)"/>
            <text x="200" y="50" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,.7)">2400 mm</text>

            <line x1="350" y1="80" x2="350" y2="240" stroke="rgba(255,255,255,.5)"/>
            <line x1="345" y1="80" x2="355" y2="80" stroke="rgba(255,255,255,.5)"/>
            <line x1="345" y1="240" x2="355" y2="240" stroke="rgba(255,255,255,.5)"/>
            <text x="365" y="165" fontFamily="JetBrains Mono" fontSize="11" fill="rgba(255,255,255,.7)">1850</text>
          </>
        )}
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,255,255,.08)"/>
            <stop offset="1" stopColor="rgba(0,0,0,.25)"/>
          </linearGradient>
          <pattern id="perf" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="1.4" fill="rgba(255,255,255,.16)"/>
          </pattern>
        </defs>
      </svg>
      <span className="ph-label">{label}</span>
      {sub && <span className="ph-corner">{sub}</span>}
    </div>
  );
};

window.TabletCoaterSchematic = TabletCoaterSchematic;
window.DetailPlaceholder = DetailPlaceholder;

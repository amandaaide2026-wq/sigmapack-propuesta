// icons.jsx — minimal industrial line icons
const Icon = ({ name, size = 22, stroke = 1.5, color = "currentColor", style }) => {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", style };
  switch (name) {
    case "drum": return <svg {...props}><ellipse cx="12" cy="6" rx="8" ry="2.5"/><path d="M4 6v12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V6"/><circle cx="9" cy="13" r=".7" fill="currentColor"/><circle cx="12" cy="11" r=".7" fill="currentColor"/><circle cx="15" cy="14" r=".7" fill="currentColor"/><circle cx="11" cy="16" r=".7" fill="currentColor"/></svg>;
    case "spray": return <svg {...props}><path d="M5 9h6l3-4h4v14h-4l-3-4H5z"/><path d="M2 11h3M2 13h3"/><circle cx="14" cy="12" r=".5" fill="currentColor"/><circle cx="11" cy="9" r=".5" fill="currentColor"/><circle cx="11" cy="15" r=".5" fill="currentColor"/></svg>;
    case "thermo": return <svg {...props}><path d="M12 3a2 2 0 0 0-2 2v9a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2z"/><line x1="12" y1="9" x2="12" y2="14"/></svg>;
    case "gauge": return <svg {...props}><path d="M3 14a9 9 0 1 1 18 0"/><path d="M12 14l4-4"/><circle cx="12" cy="14" r="1.2" fill="currentColor"/></svg>;
    case "panel": return <svg {...props}><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><circle cx="7" cy="13" r="1"/><circle cx="11" cy="13" r="1"/><rect x="14" y="12" width="5" height="2" rx=".5"/><rect x="14" y="16" width="5" height="2" rx=".5"/></svg>;
    case "fan": return <svg {...props}><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1-7 4-7 0 4-1 5-4 7zm0 4c0 3-1 7-4 7 0-4 1-5 4-7zm-2-2c-3 0-7-1-7-4 4 0 5 1 7 4zm4 0c3 0 7 1 7 4-4 0-5-1-7-4z"/></svg>;
    case "shield": return <svg {...props}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>;
    case "leaf": return <svg {...props}><path d="M5 19c0-9 6-14 14-14 0 9-5 14-14 14z"/><path d="M5 19c4-4 8-7 12-9"/></svg>;
    case "clock": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "cog": return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.5-2.4.8a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.4a7 7 0 0 0-2 1.2l-2.4-.8-2 3.5 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.5 2.4-.8a7 7 0 0 0 2 1.2L10 21h4l.5-2.4a7 7 0 0 0 2-1.2l2.4.8 2-3.5-2-1.5c.1-.4.1-.8.1-1.2z"/></svg>;
    case "doc": return <svg {...props}><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>;
    case "download": return <svg {...props}><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>;
    case "menu": return <svg {...props}><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>;
    case "x": return <svg {...props}><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>;
    case "arrow": return <svg {...props}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>;
    case "chevron-down": return <svg {...props}><polyline points="6 9 12 15 18 9"/></svg>;
    case "chevron-r": return <svg {...props}><polyline points="9 6 15 12 9 18"/></svg>;
    case "chevron-l": return <svg {...props}><polyline points="15 6 9 12 15 18"/></svg>;
    case "check": return <svg {...props}><polyline points="4 12 10 18 20 6"/></svg>;
    case "phone": return <svg {...props}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/></svg>;
    case "mail": return <svg {...props}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2 6 12 13 22 6"/></svg>;
    case "pin": return <svg {...props}><path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case "play": return <svg {...props}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>;
    case "pill": return <svg {...props}><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-30 12 12)"/><line x1="12" y1="6" x2="12" y2="18" transform="rotate(-30 12 12)"/></svg>;
    case "flask": return <svg {...props}><path d="M9 3v6l-5 9a2 2 0 0 0 1.7 3h12.6A2 2 0 0 0 20 18l-5-9V3"/><line x1="8" y1="3" x2="16" y2="3"/><line x1="6" y1="14" x2="18" y2="14"/></svg>;
    case "candy": return <svg {...props}><circle cx="12" cy="12" r="5"/><path d="M2 8l5 4-5 4M22 8l-5 4 5 4"/></svg>;
    case "fork": return <svg {...props}><path d="M5 3v8a3 3 0 0 0 6 0V3"/><line x1="8" y1="11" x2="8" y2="21"/><path d="M16 3v18"/><path d="M16 9c2 0 3-2 3-4V3"/></svg>;
    case "drop": return <svg {...props}><path d="M12 3l6 9a6 6 0 1 1-12 0z"/></svg>;
    case "calc": return <svg {...props}><rect x="4" y="3" width="16" height="18" rx="2"/><rect x="7" y="6" width="10" height="3"/><circle cx="9" cy="13" r=".8" fill="currentColor"/><circle cx="12" cy="13" r=".8" fill="currentColor"/><circle cx="15" cy="13" r=".8" fill="currentColor"/><circle cx="9" cy="17" r=".8" fill="currentColor"/><circle cx="12" cy="17" r=".8" fill="currentColor"/><circle cx="15" cy="17" r=".8" fill="currentColor"/></svg>;
    case "globe": return <svg {...props}><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case "users": return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>;
    case "ruler": return <svg {...props}><rect x="2" y="8" width="20" height="8" rx="1" transform="rotate(-15 12 12)"/><line x1="6" y1="9" x2="6" y2="13"/><line x1="10" y1="8" x2="10" y2="12"/><line x1="14" y1="7" x2="14" y2="11"/><line x1="18" y1="6" x2="18" y2="10"/></svg>;
    case "linkedin": return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M4 4h4v16H4zM6 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 8h4v2c.6-1 2-2.3 4-2.3 4 0 5 2.6 5 6V20h-4v-5.5c0-1.6-.6-2.7-2-2.7-1.3 0-2 .9-2 2.7V20h-4z"/></svg>;
    case "fb": return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7c0-1 .3-2 2-2h2V2h-3c-3 0-4 2-4 4v4H7v4h3v8z"/></svg>;
    case "yt": return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d="M22 7s-.2-1.6-.8-2.3c-.8-.9-1.7-.9-2.1-1C16 3.5 12 3.5 12 3.5s-4 0-7 .2c-.4 0-1.3.1-2.1 1C2.2 5.4 2 7 2 7s-.2 1.9-.2 3.7v1.6c0 1.9.2 3.7.2 3.7s.2 1.6.8 2.3c.8.9 1.9.9 2.4 1 1.7.2 7.3.2 7.3.2s4 0 7-.2c.4 0 1.3-.1 2.1-1 .6-.7.8-2.3.8-2.3s.2-1.9.2-3.7v-1.6C22.2 8.9 22 7 22 7zM10 14V8l5 3z"/></svg>;
    default: return null;
  }
};

window.Icon = Icon;

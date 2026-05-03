// nav.jsx — sticky top nav + mobile drawer
const Nav = ({ t, lang, setLang, onOpenQuote, dark, toggleDark }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "index.html#industrias", label: t.nav.industries },
    { href: "index.html#servicios", label: t.nav.services },
    { href: "#trust", label: t.nav.about },
    { href: "#", label: t.nav.blog },
    { href: "index.html#noticias", label: t.nav.news },
    { href: "#", label: t.nav.magazine },
    { href: "index.html#contacto", label: t.nav.contact },
  ];

  const onLinkClick = (e, href) => {
    setDrawerOpen(false);
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const el = document.getElementById(href.slice(1));
      if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: "smooth" });
    }
  };

  return (
    <>
      <header style={{
        position:"sticky", top:0, zIndex:50,
        background: scrolled ? "color-mix(in oklab, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px) saturate(140%)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition: "all .25s ease",
      }}>
        <div className="container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:"72px", gap:"24px" }}>
          {/* logo */}
          <a href="index.html" style={{ display:"flex", alignItems:"center", gap:"12px", flexShrink:0 }}>
            <img src="assets/sigmapack-symbol.png" alt="Sigmapack" width="38" height="38" style={{ display:"block" }}/>
            <span style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"22px", letterSpacing:"-0.02em", color:"var(--fg)", lineHeight:1 }}>sigmapack</span>
          </a>

          {/* desktop links */}
          <nav className="desktop-only" style={{ display:"flex", gap:"2px", alignItems:"center" }}>
            {links.map(l => (
              <a key={l.label} href={l.href} onClick={(e)=>onLinkClick(e, l.href)} style={{
                color:"var(--fg-2)",
                padding:"8px 12px", fontSize:"13.5px", fontWeight:500, cursor:"pointer", borderRadius:"6px",
                transition:"color .15s ease, background .15s ease", textDecoration:"none", whiteSpace:"nowrap",
              }}
              onMouseEnter={e=>{e.currentTarget.style.color="var(--fg)"; e.currentTarget.style.background="rgba(255,255,255,.04)";}}
              onMouseLeave={e=>{e.currentTarget.style.color="var(--fg-2)"; e.currentTarget.style.background="transparent";}}>
                {l.label}
              </a>
            ))}
          </nav>

          {/* right cluster */}
          <div style={{ display:"flex", alignItems:"center", gap:"8px", flexShrink:0 }}>
            <div className="desktop-only" style={{ display:"flex", border:"1px solid var(--line-2)", borderRadius:"6px", overflow:"hidden", flexShrink:0 }}>
              {["es","en"].map(L => (
                <button key={L} onClick={()=>setLang(L)} style={{
                  background: lang===L ? "var(--accent)" : "transparent",
                  color: lang===L ? "#fff" : "var(--fg-2)",
                  border:"none", padding:"6px 11px", fontSize:"11px", fontFamily:"var(--font-mono)",
                  letterSpacing:".1em", cursor:"pointer", textTransform:"uppercase", whiteSpace:"nowrap",
                }}>{L}</button>
              ))}
            </div>
            <button className="btn btn-primary btn-sm desktop-only" onClick={onOpenQuote} style={{ whiteSpace:"nowrap", flexShrink:0 }}>
              {t.nav.cta}
            </button>
            <button className="mobile-only" onClick={()=>setDrawerOpen(true)} style={{
              background:"transparent", border:"1px solid var(--line-2)", color:"var(--fg)",
              width:"40px", height:"40px", borderRadius:"6px", cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center"
            }}>
              <Icon name="menu" size={20}/>
            </button>
          </div>
        </div>
      </header>

      {/* drawer */}
      {drawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={()=>setDrawerOpen(false)}/>
          <aside className="drawer">
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px" }}>
              <span className="mono" style={{ fontSize:"11px", letterSpacing:".16em", color:"var(--fg-3)", textTransform:"uppercase" }}>Menu</span>
              <button onClick={()=>setDrawerOpen(false)} style={{ background:"transparent", border:"none", color:"var(--fg)", cursor:"pointer" }}>
                <Icon name="x" size={22}/>
              </button>
            </div>
            <nav style={{ display:"flex", flexDirection:"column", gap:"2px" }}>
              {links.map(l => (
                <a key={l.label} href={l.href} onClick={(e)=>onLinkClick(e, l.href)} style={{
                  color:"var(--fg)", textAlign:"left", display:"block",
                  padding:"14px 0", fontSize:"22px", fontFamily:"var(--font-display)", fontWeight:600,
                  borderBottom:"1px solid var(--line)", cursor:"pointer", textDecoration:"none",
                }}>{l.label}</a>
              ))}
            </nav>
            <div style={{ marginTop:"20px", display:"flex", gap:"8px" }}>
              {["es","en"].map(L => (
                <button key={L} onClick={()=>setLang(L)} style={{
                  flex:1,
                  background: lang===L ? "var(--accent)" : "transparent",
                  color: lang===L ? "#fff" : "var(--fg-2)",
                  border:"1px solid var(--line-2)", padding:"10px", fontSize:"12px",
                  fontFamily:"var(--font-mono)", letterSpacing:".1em", textTransform:"uppercase",
                  borderRadius:"6px", cursor:"pointer",
                }}>{L}</button>
              ))}
            </div>
            <button className="btn btn-primary" style={{ marginTop:"16px", width:"100%", justifyContent:"center" }} onClick={()=>{setDrawerOpen(false); onOpenQuote();}}>
              {t.nav.cta}
            </button>
            <div style={{ marginTop:"auto", display:"flex", flexDirection:"column", gap:"8px", color:"var(--fg-2)", fontSize:"13px" }}>
              <a href="tel:5552543905" style={{ display:"flex", alignItems:"center", gap:"10px" }}><Icon name="phone" size={14}/>(55) 5254 3905</a>
              <a href="mailto:info1@sigmapack.com.mx" style={{ display:"flex", alignItems:"center", gap:"10px" }}><Icon name="mail" size={14}/>info1@sigmapack.com.mx</a>
            </div>
          </aside>
        </>
      )}
    </>
  );
};

window.Nav = Nav;

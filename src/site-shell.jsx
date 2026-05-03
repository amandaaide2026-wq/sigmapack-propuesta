// site-shell.jsx — shared SiteNav + SiteFooter for Home, Catalog and Product
const INDUSTRIES = [
  { id:"farma",     k:"Farma & Nutracéuticos",        sub:"Farmacéutica",   href:"Catalog Pharma.html" },
  { id:"cosmetica", k:"Cosméticos & Cuidado Personal", sub:"Cosmética",      href:"#" },
  { id:"alimentos", k:"Bebidas & Alimentos",          sub:"Food & Beverage", href:"#" },
  { id:"quimica",   k:"Química & Cuidado del Hogar",  sub:"Químicos",        href:"#" },
  { id:"wipes",     k:"Wet Wipes",                    sub:"Toallitas",       href:"#" },
];

const Logo = ({ size = 38, showWord = true }) => (
  <span style={{ display:"flex", alignItems:"center", gap:"12px" }}>
    <img src="assets/sigmapack-symbol.png" alt="Sigmapack" width={size} height={size} style={{ display:"block", flexShrink:0 }}/>
    {showWord && (
      <span style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"22px", letterSpacing:"-0.02em", color:"var(--fg)", lineHeight:1 }}>
        sigmapack
      </span>
    )}
  </span>
);

const SiteNav = ({ current = "home" }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [drawer, setDrawer] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  React.useEffect(()=>{
    const f = ()=>setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", f, { passive:true }); f();
    return () => window.removeEventListener("scroll", f);
  },[]);

  const links = [
    { id:"industries", label:"Maquinaria por industria", mega:true },
    { id:"services",   label:"Servicios",      href:"#services" },
    { id:"about",      label:"Sobre Nosotros", href:"#" },
    { id:"blog",       label:"Blog",           href:"#" },
    { id:"news",       label:"Noticias",       href:"#" },
    { id:"magazine",   label:"Revista",        href:"#" },
    { id:"contact",    label:"Contacto",       href:"#contact" },
  ];

  return (
    <>
      <header style={{
        position:"sticky", top:0, zIndex:50,
        background: scrolled ? "color-mix(in oklab, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px) saturate(140%)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
        transition:"all .25s ease",
      }}>
        <div className="container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:"72px", gap:"24px" }}>
          <a href="index.html" style={{ display:"flex", alignItems:"center", gap:"10px", flexShrink:0 }}><Logo/></a>

          <nav className="desktop-only" style={{ display:"flex", gap:"4px", alignItems:"center", position:"relative" }}>
            {links.map(l => l.mega ? (
              <div key={l.id} onMouseEnter={()=>setMegaOpen(true)} onMouseLeave={()=>setMegaOpen(false)} style={{ position:"relative" }}>
                <button style={{ background:"none", border:"none", color:"var(--fg-2)", padding:"6px 10px", fontSize:"13px", fontWeight:500, cursor:"pointer", borderRadius:"6px", display:"flex", alignItems:"center", gap:"5px", whiteSpace:"nowrap" }}>
                  {l.label} <Icon name="chevron-down" size={12}/>
                </button>
                {megaOpen && (
                  <div style={{ position:"absolute", top:"100%", left:0, marginTop:"6px", width:"560px", background:"var(--bg-2)", border:"1px solid var(--line-2)", borderRadius:"var(--r-md)", padding:"14px", boxShadow:"0 30px 80px rgba(0,0,0,.5)", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6px" }}>
                    {INDUSTRIES.map(ind => (
                      <a key={ind.id} href={ind.href} style={{ padding:"12px 14px", borderRadius:"var(--r-sm)", display:"flex", flexDirection:"column", gap:"3px" }}
                        onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.04)"}
                        onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                        <span style={{ fontWeight:600, fontSize:"13.5px" }}>{ind.k}</span>
                        <span className="mono" style={{ fontSize:"10px", letterSpacing:".06em", color:"var(--fg-3)" }}>{ind.sub}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={l.id} href={l.href} style={{ background:"none", color:"var(--fg-2)", padding:"6px 10px", fontSize:"13px", fontWeight:500, borderRadius:"6px", whiteSpace:"nowrap", textDecoration:"none" }}>{l.label}</a>
            ))}
          </nav>

          <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
            <a href="tel:5552543905" className="nav-phone" style={{ display:"none", alignItems:"center", gap:"8px", color:"var(--fg-2)", fontSize:"12.5px", fontFamily:"var(--font-mono)", whiteSpace:"nowrap" }}>
              <Icon name="phone" size={14}/>
              (55) 5254 3905
            </a>
            <a className="btn btn-primary desktop-only" href="#contact">Solicitar cotización <Icon name="arrow" size={14}/></a>
            <button className="mobile-only" onClick={()=>setDrawer(true)} style={{ background:"transparent", border:"1px solid var(--line-2)", color:"var(--fg)", width:"40px", height:"40px", borderRadius:"6px", cursor:"pointer", alignItems:"center", justifyContent:"center" }}>
              <Icon name="menu" size={20}/>
            </button>
          </div>
        </div>
      </header>

      {drawer && (
        <>
          <div className="drawer-backdrop" onClick={()=>setDrawer(false)}/>
          <aside className="drawer">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" }}>
              <span className="mono" style={{ fontSize:"11px", letterSpacing:".16em", color:"var(--fg-3)", textTransform:"uppercase" }}>Menú</span>
              <button onClick={()=>setDrawer(false)} style={{ background:"transparent", border:"none", color:"var(--fg)" }}><Icon name="x" size={22}/></button>
            </div>
            <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"10px" }}>Industrias</div>
            {INDUSTRIES.map(ind => <a key={ind.id} href={ind.href} style={{ padding:"12px 0", borderBottom:"1px solid var(--line)", fontSize:"15px" }}>{ind.k}</a>)}
            <a className="btn btn-primary" style={{ marginTop:"20px", justifyContent:"center" }} href="#contact">Solicitar cotización</a>
          </aside>
        </>
      )}
    </>
  );
};

const SiteFooter = () => (
  <footer style={{ background:"var(--bg)", borderTop:"1px solid var(--line)", padding:"56px 0 32px", marginTop:"40px" }}>
    <div className="container">
      <div className="site-footer-grid">
        <div>
          <div style={{ marginBottom:"16px" }}><Logo/></div>
          <p style={{ color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.6, margin:"0 0 16px" }}>Desde 2002, su mejor aliado para la importación de maquinaria de marcas de prestigio mundial y alto desempeño para el proceso, acondicionamiento y empaque.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:"6px", color:"var(--fg-2)", fontSize:"12.5px", fontFamily:"var(--font-mono)" }}>
            <a href="tel:5552543905" style={{ display:"flex", gap:"8px", alignItems:"center" }}><Icon name="phone" size={12}/>(55) 5254 3905</a>
            <a href="tel:5552541475" style={{ display:"flex", gap:"8px", alignItems:"center" }}><Icon name="phone" size={12}/>(55) 5254 1475</a>
            <a href="mailto:info1@sigmapack.com.mx" style={{ display:"flex", gap:"8px", alignItems:"center" }}><Icon name="mail" size={12}/>info1@sigmapack.com.mx</a>
          </div>
        </div>
        {[
          { h:"Industrias", links:INDUSTRIES.map(i=>i.k) },
          { h:"Servicios", links:["Calificación IQ/OQ/PQ","Mantenimiento y refacciones","Capacitación","Retrofits","Validación"] },
          { h:"Compañía", links:["Sobre nosotros","Casos de éxito","Blog técnico","Noticias","Contacto"] },
        ].map((c,i)=>(
          <div key={i}>
            <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"14px" }}>{c.h}</div>
            <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"10px" }}>
              {c.links.map((l,j)=><li key={j}><a href="#" style={{ color:"var(--fg-2)", fontSize:"13px" }}>{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:"16px", borderTop:"1px solid var(--line)", paddingTop:"20px" }}>
        <span className="mono" style={{ fontSize:"11px", color:"var(--fg-3)" }}>© 2002–2026 Sigmapack S.A. de C.V.</span>
        <span className="mono" style={{ fontSize:"11px", color:"var(--fg-3)" }}>Av. Viaducto Miguel Alemán 904, Desp. 501-502 · Col. Nápoles, Benito Juárez · CDMX 03810</span>
      </div>
    </div>
  </footer>
);

window.SiteNav = SiteNav;
window.SiteFooter = SiteFooter;
window.INDUSTRIES = INDUSTRIES;

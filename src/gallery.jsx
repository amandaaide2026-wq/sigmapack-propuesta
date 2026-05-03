// gallery.jsx — carousel + thumbnails
const Gallery = ({ t }) => {
  const slides = [
    { kind: "drum",   label: t === I18N.es ? "Tambor perforado" : "Perforated drum",     sub: "DETAIL · 01" },
    { kind: "spray",  label: t === I18N.es ? "Sistema de aspersión" : "Spray system",    sub: "DETAIL · 02" },
    { kind: "panel",  label: t === I18N.es ? "Panel HMI · 15\"" : "HMI panel · 15\"",     sub: "DETAIL · 03" },
    { kind: "duct",   label: t === I18N.es ? "Manejadora de aire" : "Air handler",        sub: "DETAIL · 04" },
    { kind: "tablets",label: t === I18N.es ? "Tabletas recubiertas" : "Coated tablets",   sub: "DETAIL · 05" },
    { kind: "dim",    label: t === I18N.es ? "Dimensiones" : "Footprint dimensions",      sub: "DETAIL · 06" },
  ];
  const [i, setI] = React.useState(0);
  const go = (n) => setI((n + slides.length) % slides.length);
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowRight") go(i+1); if (e.key === "ArrowLeft") go(i-1); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i]);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.gallery.num}</div>
            <h2 className="h2">{t.sections.gallery.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.gallery.lead}</p>
          </div>
          <div style={{ display:"flex", gap:"8px" }}>
            <button className="btn btn-ghost btn-sm" onClick={()=>go(i-1)} aria-label="Prev"><Icon name="chevron-l" size={16}/></button>
            <button className="btn btn-ghost btn-sm" onClick={()=>go(i+1)} aria-label="Next"><Icon name="chevron-r" size={16}/></button>
            <span className="mono" style={{ alignSelf:"center", color:"var(--fg-3)", fontSize:"12px", marginLeft:"8px", minWidth:"54px" }}>
              {String(i+1).padStart(2,"0")} / {String(slides.length).padStart(2,"0")}
            </span>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:"24px" }}>
          <div style={{ position:"relative" }}>
            <DetailPlaceholder kind={slides[i].kind} label={slides[i].label} sub={slides[i].sub}/>
            <button onClick={()=>go(i-1)} style={{
              position:"absolute", left:"16px", top:"50%", transform:"translateY(-50%)",
              width:"44px", height:"44px", borderRadius:"50%", border:"1px solid var(--line-2)",
              background:"rgba(0,0,0,.5)", backdropFilter:"blur(8px)", color:"var(--fg)", cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center",
            }} aria-label="Prev"><Icon name="chevron-l" size={18}/></button>
            <button onClick={()=>go(i+1)} style={{
              position:"absolute", right:"16px", top:"50%", transform:"translateY(-50%)",
              width:"44px", height:"44px", borderRadius:"50%", border:"1px solid var(--line-2)",
              background:"rgba(0,0,0,.5)", backdropFilter:"blur(8px)", color:"var(--fg)", cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center",
            }} aria-label="Next"><Icon name="chevron-r" size={18}/></button>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", alignContent:"start" }}>
            {slides.map((s, idx) => (
              <button key={idx} onClick={()=>setI(idx)} style={{
                padding:0, border: idx===i ? "2px solid var(--accent)" : "1px solid var(--line-2)",
                background:"transparent", borderRadius:"var(--r-sm)", overflow:"hidden", cursor:"pointer",
                aspectRatio:"4/3",
                opacity: idx===i ? 1 : .65, transition:"opacity .15s ease",
              }} onMouseEnter={e=>e.currentTarget.style.opacity=1} onMouseLeave={e=>e.currentTarget.style.opacity = idx===i ? 1 : .65}>
                <DetailPlaceholder kind={s.kind} label={s.label}/>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

window.Gallery = Gallery;

// related.jsx — productos relacionados
const Related = ({ t, lang }) => {
  const items = lang==="es" ? [
    { k:"Tableteadora automática", d:"Producción 6,000–600,000 tab/h", i:"pill" },
    { k:"Granulador de lecho fluidizado", d:"Granulación, secado y recubrimiento", i:"fan" },
    { k:"Mezcladora de polvos en V", d:"50–2,000 L · acero 316L sanitario", i:"flask" },
    { k:"Blisteadora farmacéutica", d:"Hasta 600 blisters/min · cambio rápido", i:"panel" },
    { k:"Contadora de tabletas", d:"4–24 canales · ±1 tab por frasco", i:"calc" },
    { k:"Estuchadora automática", d:"Hasta 250 estuches/min", i:"doc" },
  ] : [
    { k:"Automatic tablet press", d:"6,000–600,000 tab/h output", i:"pill" },
    { k:"Fluid bed granulator", d:"Granulation, drying and coating", i:"fan" },
    { k:"V-type powder blender", d:"50–2,000 L · sanitary 316L", i:"flask" },
    { k:"Pharma blister machine", d:"Up to 600 blisters/min · quick change", i:"panel" },
    { k:"Tablet counter", d:"4–24 channels · ±1 tab per bottle", i:"calc" },
    { k:"Automatic cartoner", d:"Up to 250 cartons/min", i:"doc" },
  ];

  return (
    <section id="related" className="section">
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.related.num}</div>
            <h2 className="h2">{t.sections.related.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.related.lead}</p>
          </div>
          <button className="btn btn-ghost btn-sm">{lang==="es"?"Ver línea completa":"See full line"} <Icon name="arrow" size={14}/></button>
        </div>

        <div className="grid grid-3 keep-2-mobile" style={{ gap:"14px" }}>
          {items.map((it,i)=>(
            <a key={i} href="#" className="card hover lift" style={{ padding:0, display:"flex", flexDirection:"column", overflow:"hidden", textDecoration:"none", color:"inherit" }}>
              <div className="ph" style={{ aspectRatio:"4/3" }}>
                <svg viewBox="0 0 200 150" width="100%" height="100%">
                  <rect x="40" y="30" width="120" height="90" rx="4" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.18)"/>
                  <circle cx="100" cy="75" r="22" fill="none" stroke="rgba(255,255,255,.25)"/>
                  <Icon/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", color:"var(--fg-2)" }}>
                  <Icon name={it.i} size={48} color="var(--fg-2)"/>
                </div>
                <span className="ph-corner">{String(i+1).padStart(2,"0")}</span>
              </div>
              <div style={{ padding:"22px" }}>
                <h4 style={{ margin:"0 0 6px", fontSize:"16px", fontWeight:600, fontFamily:"var(--font-display)" }}>{it.k}</h4>
                <p style={{ margin:"0 0 14px", color:"var(--fg-2)", fontSize:"13px" }}>{it.d}</p>
                <span style={{ display:"inline-flex", alignItems:"center", gap:"6px", color:"var(--accent)", fontSize:"13px", fontWeight:600 }}>
                  {t.common.learn} <Icon name="arrow" size={13}/>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Related = Related;

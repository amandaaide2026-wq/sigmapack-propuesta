// trust.jsx — años, certificaciones, logos, casos, mapa LATAM, testimonio
const Trust = ({ t, lang }) => {
  const certs = [
    { k:"cGMP", d:lang==="es"?"Buenas prácticas":"Good practices" },
    { k:"FDA 21 CFR Part 11", d:lang==="es"?"Datos electrónicos":"Electronic records" },
    { k:"ISO 9001:2015", d:lang==="es"?"Calidad":"Quality" },
    { k:"ISO 14001", d:lang==="es"?"Ambiental":"Environmental" },
    { k:"ATEX", d:lang==="es"?"Atmósferas explosivas":"Explosive atmospheres"  },
    { k:"COFEPRIS", d:lang==="es"?"Regulación MX":"MX regulation" },
  ];
  const cases = lang==="es" ? [
    { k:"Laboratorio multinacional · Toluca", d:"Línea TC-600 instalada para campaña multivitamínica de 12 SKUs. OEE +14% en seis meses.", m:"+14% OEE" },
    { k:"Genéricos farma · Guadalajara",      d:"Migración de pan tradicional a TC-300 chamber-type. Cambio de formato pasó de 2h a 28 min.", m:"−76% changeover" },
    { k:"Nutracéutica regional · CDMX",       d:"Tres TC-100 lab para desarrollo formulación. 38 nuevos productos en 18 meses.", m:"38 nuevos SKUs" },
  ] : [
    { k:"Multinational lab · Toluca",         d:"TC-600 line installed for 12-SKU multivitamin campaign. OEE up 14% in six months.", m:"+14% OEE" },
    { k:"Generics pharma · Guadalajara",      d:"Migration from traditional pan to TC-300 chamber-type. Changeover went from 2h to 28 min.", m:"−76% changeover" },
    { k:"Regional nutraceutical · Mexico City",d:"Three TC-100 lab units for formulation R&D. 38 new products in 18 months.", m:"38 new SKUs" },
  ];

  // marquee logos (placeholder text)
  const logoNames = ["LABORTEX","GENFARMA","NUTRA·LATAM","BIO·MEX","HEALTHCO","PHARMA·NORTE","COSMOLABS","GREEN·SEEDS","VITAFORTE","PROBIOS","ALIMENTOS·DEL·VALLE","CHEMIA"];

  // mini map
  const pins = [
    { x: 142, y: 60,  city:"MTY" },
    { x: 152, y: 102, city:"GDL" },
    { x: 175, y: 120, city:"CDMX" },
    { x: 198, y: 138, city:"PUE" },
    { x: 218, y: 176, city:"OAX" },
    { x: 240, y: 220, city:"GUA" },
    { x: 270, y: 260, city:"BOG" },
    { x: 320, y: 320, city:"LIM" },
    { x: 360, y: 360, city:"SCL" },
    { x: 380, y: 290, city:"SAO" },
  ];

  return (
    <section id="trust" className="section">
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.trust.num}</div>
            <h2 className="h2">{t.sections.trust.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.trust.lead}</p>
          </div>
        </div>

        {/* big number row */}
        <div className="grid grid-4 keep-2-mobile" style={{ gap:"0", border:"1px solid var(--line)", borderRadius:"var(--r-md)", overflow:"hidden", marginBottom:"56px" }}>
          {[
            { v:"32", l:lang==="es"?"Años en el mercado":"Years in the market" },
            { v:"480+", l:lang==="es"?"Equipos instalados":"Installed equipment" },
            { v:"14", l:lang==="es"?"Países":"Countries" },
            { v:"99.2%", l:lang==="es"?"Uptime promedio":"Average uptime" },
          ].map((s,i)=>(
            <div key={i} style={{ padding:"32px", borderRight: i<3 ? "1px solid var(--line)" : "none", background:"var(--bg-2)" }}>
              <div className="display" style={{ fontSize:"clamp(40px, 4.5vw, 64px)", lineHeight:1, color:"var(--fg)", margin:"0 0 8px" }}>{s.v}</div>
              <div className="mono" style={{ fontSize:"11px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase" }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* certs + map row */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"24px", marginBottom:"56px" }}>
          {/* certs */}
          <div className="card" style={{ padding:"28px" }}>
            <div className="mono" style={{ fontSize:"11px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"20px" }}>
              {lang==="es"?"Certificaciones":"Certifications"}
            </div>
            <div className="grid grid-2" style={{ gap:"12px" }}>
              {certs.map((c,i) => (
                <div key={i} style={{ padding:"14px", border:"1px solid var(--line)", borderRadius:"var(--r-sm)", display:"flex", alignItems:"center", gap:"12px" }}>
                  <Icon name="shield" size={20} color="var(--accent)"/>
                  <div>
                    <div style={{ fontWeight:600, fontSize:"13.5px" }}>{c.k}</div>
                    <div className="mono" style={{ fontSize:"10px", letterSpacing:".08em", color:"var(--fg-3)", textTransform:"uppercase" }}>{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* mini map */}
          <div className="card" style={{ padding:"28px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"20px" }}>
              <div className="mono" style={{ fontSize:"11px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase" }}>
                {lang==="es"?"Cobertura · Latinoamérica":"Coverage · Latin America"}
              </div>
              <Icon name="globe" size={18} color="var(--fg-3)"/>
            </div>
            <div style={{ position:"relative", aspectRatio:"4/3", background:"var(--bg-3)", borderRadius:"var(--r-sm)", overflow:"hidden", border:"1px solid var(--line)" }}>
              <svg viewBox="0 0 480 400" width="100%" height="100%">
                {/* simplified LATAM-ish silhouette */}
                <path d="M120 30 L 220 30 L 250 80 L 280 130 L 310 200 L 290 270 L 320 310 L 380 320 L 380 380 L 280 380 L 240 340 L 220 290 L 200 220 L 170 170 L 130 110 Z"
                  fill="rgba(255,255,255,.05)" stroke="var(--line-2)" strokeWidth="1"/>
                {pins.map((p,i)=>(
                  <g key={i}>
                    <circle cx={p.x} cy={p.y} r="12" fill="var(--accent)" opacity=".18"/>
                    <circle cx={p.x} cy={p.y} r="4" fill="var(--accent)"/>
                    <text x={p.x + 8} y={p.y + 3} fontSize="9" fontFamily="JetBrains Mono" fill="var(--fg-2)" letterSpacing=".05em">{p.city}</text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em", marginTop:"14px" }}>
              {lang==="es"?"Servicio técnico ≤ 48 h en sitio · 14 países":"On-site technical service ≤ 48 h · 14 countries"}
            </div>
          </div>
        </div>

        {/* cases */}
        <div className="grid grid-3" style={{ gap:"14px", marginBottom:"56px" }}>
          {cases.map((c,i)=>(
            <div key={i} className="card hover lift" style={{ padding:"26px" }}>
              <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--accent)", textTransform:"uppercase", marginBottom:"16px" }}>
                {lang==="es"?`Caso ${i+1}`:`Case ${i+1}`} · {c.m}
              </div>
              <h4 style={{ margin:"0 0 10px", fontSize:"16px", fontWeight:600, fontFamily:"var(--font-display)" }}>{c.k}</h4>
              <p style={{ margin:0, color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.55 }}>{c.d}</p>
            </div>
          ))}
        </div>

        {/* testimonial */}
        <div className="card" style={{ padding:"48px", borderColor:"var(--line-2)", marginBottom:"40px", display:"grid", gridTemplateColumns:"60px 1fr 200px", gap:"32px", alignItems:"center" }}>
          <div style={{ fontFamily:"var(--font-display)", fontSize:"80px", lineHeight:1, color:"var(--accent)" }}>“</div>
          <div>
            <p style={{ margin:"0 0 16px", fontSize:"clamp(18px, 1.6vw, 22px)", lineHeight:1.45, fontFamily:"var(--font-display)", letterSpacing:"-0.01em", color:"var(--fg)" }}>
              {lang==="es"
                ? "Migrar a la TC-300 redujo nuestro cambio de formato de dos horas a media. Validar el equipo bajo cGMP fue, sinceramente, la parte más sencilla del proyecto."
                : "Migrating to the TC-300 cut our changeover from two hours to thirty minutes. Validating the unit under cGMP was honestly the easiest part of the project."}
            </p>
            <div className="mono" style={{ fontSize:"11px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase" }}>
              MARÍA F. SOLÍS · {lang==="es"?"Director de Producción":"Production Director"} · GENFARMA
            </div>
          </div>
          <div className="ph" style={{ aspectRatio:"1", borderRadius:"50%", overflow:"hidden", border:"1px solid var(--line-2)" }}>
            <span className="ph-label" style={{ fontSize:"9px" }}>FOTO</span>
          </div>
        </div>

        {/* logos marquee */}
        <div style={{ borderTop:"1px solid var(--line)", borderBottom:"1px solid var(--line)", padding:"24px 0", overflow:"hidden", position:"relative" }}>
          <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".16em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"16px", textAlign:"center" }}>
            {lang==="es"?"Confían en nosotros":"Trusted by"}
          </div>
          <div style={{ display:"flex", width:"max-content", animation:"marquee 40s linear infinite", gap:"56px", paddingLeft:"56px" }}>
            {[...logoNames, ...logoNames].map((n,i)=>(
              <div key={i} style={{
                fontFamily:"var(--font-display)", fontWeight:700, fontSize:"22px",
                color:"var(--fg-3)", letterSpacing:".06em", whiteSpace:"nowrap",
                opacity:.7,
              }}>{n}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

window.Trust = Trust;

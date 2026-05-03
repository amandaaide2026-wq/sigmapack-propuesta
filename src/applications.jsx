// applications.jsx — filter by industry
const Applications = ({ t, lang }) => {
  const industries = lang === "es" ? [
    { id:"pharma",   k:"Farmacéutica",     i:"pill",   sub:"Sólidos orales recubiertos" },
    { id:"nutra",    k:"Nutracéuticos",    i:"flask",  sub:"Vitaminas y suplementos" },
    { id:"food",     k:"Alimentos",        i:"fork",   sub:"Confitería y chicles" },
    { id:"cosmetic", k:"Cosméticos",       i:"drop",   sub:"Pellets y micropartículas" },
    { id:"agri",     k:"Agroquímica",      i:"leaf",   sub:"Recubrimiento de semillas" },
  ] : [
    { id:"pharma",   k:"Pharmaceutical",   i:"pill",   sub:"Coated oral solids" },
    { id:"nutra",    k:"Nutraceuticals",   i:"flask",  sub:"Vitamins and supplements" },
    { id:"food",     k:"Food",             i:"fork",   sub:"Confectionery and gum" },
    { id:"cosmetic", k:"Cosmetics",        i:"drop",   sub:"Pellets and microparticles" },
    { id:"agri",     k:"Agrochemical",     i:"leaf",   sub:"Seed coating" },
  ];

  const apps = lang === "es" ? {
    pharma: [
      { k:"Recubrimiento entérico",  d:"Polímeros resistentes a pH ácido para liberación intestinal", tablet:"6–12 mm" },
      { k:"Recubrimiento de película",d:"HPMC, opadry · 3–5% incremento de peso",                   tablet:"5–18 mm" },
      { k:"Liberación modificada",   d:"Ethylcellulose · perfil sostenido 8–12 h",                  tablet:"7–14 mm" },
      { k:"Tabletas masticables",    d:"Recubrimiento de sabor y enmascaramiento",                  tablet:"10–22 mm" },
    ],
    nutra: [
      { k:"Multivitamínicos",        d:"Recubrimiento brillante con barrera UV",                    tablet:"12–22 mm" },
      { k:"Probióticos",              d:"Recubrimiento entérico de baja temperatura (≤45 °C)",       tablet:"8–14 mm" },
      { k:"Minerales (Fe, Ca, Mg)",   d:"Enmascaramiento de sabor metálico",                         tablet:"10–18 mm" },
    ],
    food: [
      { k:"Chicles confitados",      d:"Capas de azúcar duras · 30–45% incremento de peso",          tablet:"4–10 mm" },
      { k:"Grageas y dulces",        d:"Recubrimiento brillante y coloreado",                        tablet:"6–14 mm" },
    ],
    cosmetic: [
      { k:"Pellets cosméticos",      d:"Recubrimiento polimérico para liberación gradual",           tablet:"2–5 mm" },
      { k:"Microesferas",             d:"Encapsulación de fragancias y aceites",                     tablet:"1–3 mm" },
    ],
    agri: [
      { k:"Semillas tratadas",        d:"Polímeros con pesticida y fungicida",                       tablet:"3–8 mm" },
      { k:"Fertilizantes recubiertos",d:"Liberación controlada por temperatura/humedad",             tablet:"2–6 mm" },
    ],
  } : {
    pharma: [
      { k:"Enteric coating",          d:"pH-resistant polymers for intestinal release",              tablet:"6–12 mm" },
      { k:"Film coating",             d:"HPMC, opadry · 3–5% weight gain",                            tablet:"5–18 mm" },
      { k:"Modified release",         d:"Ethylcellulose · 8–12 h sustained profile",                 tablet:"7–14 mm" },
      { k:"Chewable tablets",         d:"Flavor coating and taste masking",                          tablet:"10–22 mm" },
    ],
    nutra: [
      { k:"Multivitamins",            d:"Glossy coating with UV barrier",                            tablet:"12–22 mm" },
      { k:"Probiotics",                d:"Low-temp enteric coating (≤45 °C)",                         tablet:"8–14 mm" },
      { k:"Minerals (Fe, Ca, Mg)",    d:"Metallic taste masking",                                    tablet:"10–18 mm" },
    ],
    food: [
      { k:"Coated gum",               d:"Hard sugar layers · 30–45% weight gain",                    tablet:"4–10 mm" },
      { k:"Dragées and candy",        d:"Glossy colored coating",                                    tablet:"6–14 mm" },
    ],
    cosmetic: [
      { k:"Cosmetic pellets",         d:"Polymer coating for gradual release",                       tablet:"2–5 mm" },
      { k:"Microspheres",              d:"Fragrance and oil encapsulation",                          tablet:"1–3 mm" },
    ],
    agri: [
      { k:"Treated seeds",            d:"Polymers with pesticide and fungicide",                     tablet:"3–8 mm" },
      { k:"Coated fertilizers",       d:"Temperature/humidity controlled release",                   tablet:"2–6 mm" },
    ],
  };

  const [active, setActive] = React.useState("pharma");

  return (
    <section id="applications" className="section">
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.applications.num}</div>
            <h2 className="h2">{t.sections.applications.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.applications.lead}</p>
          </div>
        </div>

        {/* industry filter */}
        <div style={{ display:"flex", gap:"10px", flexWrap:"wrap", marginBottom:"32px" }}>
          {industries.map(ind => (
            <button key={ind.id} onClick={()=>setActive(ind.id)} className="lift" style={{
              padding:"14px 20px",
              background: active===ind.id ? "var(--accent)" : "var(--bg-2)",
              color: active===ind.id ? "#fff" : "var(--fg)",
              border:"1px solid",
              borderColor: active===ind.id ? "var(--accent)" : "var(--line-2)",
              borderRadius:"var(--r-sm)", cursor:"pointer",
              display:"flex", alignItems:"center", gap:"12px",
              minWidth:"180px",
            }}>
              <Icon name={ind.i} size={20}/>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-start", gap:"2px" }}>
                <span style={{ fontWeight:600, fontSize:"13.5px" }}>{ind.k}</span>
                <span className="mono" style={{ fontSize:"10px", opacity: active===ind.id ? .8 : .5, letterSpacing:".06em" }}>{ind.sub}</span>
              </div>
            </button>
          ))}
        </div>

        {/* application list */}
        <div className="grid grid-2" style={{ gap:"14px" }}>
          {apps[active].map((a, i) => (
            <div key={i} className="card hover lift" style={{ padding:"24px", display:"flex", justifyContent:"space-between", gap:"24px", alignItems:"flex-start" }}>
              <div style={{ flex:1 }}>
                <h4 style={{ margin:"0 0 8px", fontSize:"17px", fontWeight:600, fontFamily:"var(--font-display)", letterSpacing:"-0.01em" }}>{a.k}</h4>
                <p style={{ margin:0, color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.5 }}>{a.d}</p>
              </div>
              <div style={{ textAlign:"right", flexShrink:0 }}>
                <div className="mono" style={{ fontSize:"10px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"4px" }}>{lang==="es"?"Geometría":"Geometry"}</div>
                <div className="mono" style={{ fontSize:"15px", color:"var(--fg)", fontWeight:600 }}>{a.tablet}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Applications = Applications;

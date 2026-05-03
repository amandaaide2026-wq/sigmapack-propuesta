// process.jsx — diagrama paso a paso del proceso de recubrimiento
const Process = ({ t, lang }) => {
  const steps = lang === "es" ? [
    { n:"01", k:"Carga del lote", d:"Las tabletas núcleo se cargan al tambor perforado por la apertura frontal.", i:"pill" },
    { n:"02", k:"Precalentamiento", d:"Aire entrante se acondiciona a 55–65 °C; el lecho alcanza temperatura objetivo.", i:"thermo" },
    { n:"03", k:"Aspersión", d:"3–5 boquillas atomizan la suspensión sobre el lecho en rotación continua.", i:"spray" },
    { n:"04", k:"Secado simultáneo", d:"Flujo cruzado evapora el solvente; el control PID mantiene ±0.5 °C.", i:"fan" },
    { n:"05", k:"Curado", d:"Fase final con aire caliente seco para fijar el polímero del recubrimiento.", i:"clock" },
    { n:"06", k:"Descarga validada", d:"Giro inverso vacía el tambor; muestreo automático opcional para QA.", i:"check" },
  ] : [
    { n:"01", k:"Batch loading", d:"Core tablets are loaded into the perforated drum through the front opening.", i:"pill" },
    { n:"02", k:"Preheat", d:"Inlet air is conditioned to 55–65 °C; the bed reaches target temperature.", i:"thermo" },
    { n:"03", k:"Spray application", d:"3–5 nozzles atomize the suspension onto the continuously rotating bed.", i:"spray" },
    { n:"04", k:"Simultaneous drying", d:"Cross-flow evaporates the solvent; PID control holds ±0.5 °C.", i:"fan" },
    { n:"05", k:"Curing", d:"Final phase with hot dry air sets the coating polymer.", i:"clock" },
    { n:"06", k:"Validated discharge", d:"Reverse rotation empties the drum; optional automatic sampling for QA.", i:"check" },
  ];

  return (
    <section id="process" className="section dotgrid" style={{ borderTop:"1px solid var(--line)", borderBottom:"1px solid var(--line)" }}>
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.process.num}</div>
            <h2 className="h2">{t.sections.process.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.process.lead}</p>
          </div>
        </div>

        <div style={{ position:"relative" }}>
          <div className="grid grid-3 keep-2-mobile" style={{ gap:"1px", background:"var(--line)", border:"1px solid var(--line)", borderRadius:"var(--r-md)", overflow:"hidden" }}>
            {steps.map((s, idx) => (
              <div key={idx} style={{
                background:"var(--bg-2)",
                padding:"28px 26px",
                display:"flex", flexDirection:"column", gap:"14px",
                position:"relative",
                minHeight:"220px",
              }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <span className="mono" style={{ fontSize:"11px", color:"var(--accent)", letterSpacing:".14em", fontWeight:600 }}>{s.n}</span>
                  <Icon name={s.i} size={22} color="var(--fg-2)"/>
                </div>
                <h4 style={{ margin:0, fontSize:"18px", fontWeight:600, fontFamily:"var(--font-display)", letterSpacing:"-0.01em" }}>{s.k}</h4>
                <p style={{ margin:0, fontSize:"13.5px", color:"var(--fg-2)", lineHeight:1.55 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* timeline strip */}
        <div style={{ marginTop:"32px", padding:"18px 24px", border:"1px solid var(--line-2)", borderRadius:"var(--r-md)", display:"flex", alignItems:"center", gap:"24px", flexWrap:"wrap" }}>
          <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", textTransform:"uppercase", color:"var(--fg-3)" }}>
            {lang==="es" ? "Tiempo de ciclo típico" : "Typical cycle time"}
          </div>
          <div style={{ flex:1, minWidth:"260px", display:"flex", height:"8px", borderRadius:"4px", overflow:"hidden" }}>
            <div style={{ width:"8%", background:"var(--accent)", opacity:.4 }} title="Loading"/>
            <div style={{ width:"15%", background:"var(--accent)", opacity:.55 }} title="Preheat"/>
            <div style={{ width:"45%", background:"var(--accent)" }} title="Spray + Dry"/>
            <div style={{ width:"22%", background:"var(--accent)", opacity:.7 }} title="Cure"/>
            <div style={{ width:"10%", background:"var(--accent)", opacity:.45 }} title="Discharge"/>
          </div>
          <div className="mono" style={{ fontSize:"14px", fontWeight:600 }}>2.5 – 4.5 h</div>
        </div>
      </div>
    </section>
  );
};

window.Process = Process;

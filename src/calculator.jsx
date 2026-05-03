// calculator.jsx — capacity estimator
const Calculator = ({ t, lang }) => {
  const [batch, setBatch] = React.useState(150);   // kg
  const [tabletWeight, setTabletWeight] = React.useState(450); // mg
  const [coatingPct, setCoatingPct] = React.useState(4); // %

  const tabletsCount = Math.round((batch * 1_000_000) / tabletWeight); // tablets per batch
  let recommendedModel = "TC-100";
  if (batch > 12 && batch <= 300) recommendedModel = "TC-300";
  if (batch > 300) recommendedModel = "TC-600";

  // ballpark cycle time by load fraction
  const cap = recommendedModel === "TC-100" ? 12 : recommendedModel === "TC-300" ? 300 : 600;
  const loadFrac = Math.min(1, batch / cap);
  // base 2.5h + coating-pct dependent
  const cycleHours = (1.5 + coatingPct * 0.35 + loadFrac * 1.2).toFixed(1);

  return (
    <section id="calculator" className="section" style={{ background:"var(--bg-2)" }}>
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.calculator.num}</div>
            <h2 className="h2">{t.sections.calculator.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.calculator.lead}</p>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.1fr", gap:"40px", alignItems:"stretch" }}>
          {/* inputs */}
          <div className="card" style={{ padding:"32px", display:"flex", flexDirection:"column", gap:"24px" }}>
            <div className="mono" style={{ fontSize:"11px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase" }}>
              {lang==="es" ? "Parámetros del lote" : "Batch parameters"}
            </div>

            <div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"10px" }}>
                <label style={{ fontSize:"14px", color:"var(--fg-2)" }}>{lang==="es"?"Tamaño de lote":"Batch size"}</label>
                <span className="mono" style={{ fontSize:"14px", fontWeight:600 }}>{batch} kg</span>
              </div>
              <input type="range" min="5" max="600" value={batch} onChange={e=>setBatch(+e.target.value)} style={{ width:"100%", accentColor:"var(--accent)" }}/>
              <div className="mono" style={{ display:"flex", justifyContent:"space-between", fontSize:"10.5px", color:"var(--fg-3)", marginTop:"6px" }}>
                <span>5 kg</span><span>600 kg</span>
              </div>
            </div>

            <div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"10px" }}>
                <label style={{ fontSize:"14px", color:"var(--fg-2)" }}>{lang==="es"?"Peso por tableta":"Weight per tablet"}</label>
                <span className="mono" style={{ fontSize:"14px", fontWeight:600 }}>{tabletWeight} mg</span>
              </div>
              <input type="range" min="50" max="1500" step="10" value={tabletWeight} onChange={e=>setTabletWeight(+e.target.value)} style={{ width:"100%", accentColor:"var(--accent)" }}/>
            </div>

            <div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"10px" }}>
                <label style={{ fontSize:"14px", color:"var(--fg-2)" }}>{lang==="es"?"Incremento de peso (%)":"Weight gain (%)"}</label>
                <span className="mono" style={{ fontSize:"14px", fontWeight:600 }}>{coatingPct}%</span>
              </div>
              <input type="range" min="1" max="40" value={coatingPct} onChange={e=>setCoatingPct(+e.target.value)} style={{ width:"100%", accentColor:"var(--accent)" }}/>
            </div>

            <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", lineHeight:1.5, paddingTop:"12px", borderTop:"1px solid var(--line)" }}>
              {lang==="es"
                ? "* Estimación basada en cargas típicas. Para validación de proceso solicite estudio DoE con muestras reales."
                : "* Estimate based on typical loads. For process validation request a DoE study with real samples."}
            </div>
          </div>

          {/* output */}
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div className="card" style={{ padding:"32px", borderColor:"var(--accent)", background:"linear-gradient(180deg, color-mix(in oklab, var(--accent) 8%, var(--bg-2)), var(--bg-2))" }}>
              <div className="mono" style={{ fontSize:"11px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"12px" }}>
                {lang==="es"?"Modelo recomendado":"Recommended model"}
              </div>
              <div style={{ display:"flex", alignItems:"baseline", gap:"16px", marginBottom:"6px" }}>
                <span className="display" style={{ fontSize:"56px", color:"var(--accent)", margin:0 }}>{recommendedModel}</span>
                <span className="mono" style={{ fontSize:"12px", color:"var(--fg-2)" }}>·  {cap} kg max</span>
              </div>
              <div style={{ height:"6px", background:"var(--bg-3)", borderRadius:"3px", overflow:"hidden", marginTop:"12px" }}>
                <div style={{ width:`${loadFrac*100}%`, height:"100%", background:"var(--accent)" }}/>
              </div>
              <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", marginTop:"8px" }}>
                {lang==="es"?"Carga":"Load"}: {(loadFrac*100).toFixed(0)}% · {batch} kg / {cap} kg
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
              <div className="card" style={{ padding:"22px" }}>
                <div className="mono" style={{ fontSize:"10px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"8px" }}>
                  {lang==="es"?"Tabletas por lote":"Tablets per batch"}
                </div>
                <div className="mono" style={{ fontSize:"24px", fontWeight:600 }}>{tabletsCount.toLocaleString("en-US")}</div>
              </div>
              <div className="card" style={{ padding:"22px" }}>
                <div className="mono" style={{ fontSize:"10px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"8px" }}>
                  {lang==="es"?"Tiempo de ciclo":"Cycle time"}
                </div>
                <div className="mono" style={{ fontSize:"24px", fontWeight:600 }}>≈ {cycleHours} h</div>
              </div>
            </div>

            <button className="btn btn-primary" style={{ marginTop:"4px" }} onClick={()=>document.getElementById("quote")?.scrollIntoView({behavior:"smooth", block:"start"})}>
              {lang==="es"?"Solicitar cotización para esta configuración":"Request a quote for this configuration"}
              <Icon name="arrow" size={14}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Calculator = Calculator;

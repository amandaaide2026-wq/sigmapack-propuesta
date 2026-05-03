// features.jsx — features vs benefits, side by side
const Features = ({ t, lang }) => {
  const features = lang === "es" ? [
    { i:"drum",  k:"Tambor perforado de acero inoxidable 316L", d:"Ø 1.2 m · perforación uniforme para flujo cruzado óptimo de aire" },
    { i:"spray", k:"Sistema de aspersión multi-pistola", d:"3–5 boquillas anti-goteo · presión y flujo regulables independientemente" },
    { i:"panel", k:"HMI 15\" con receta de 200 lotes", d:"Trazabilidad por usuario, exportación CSV/PDF, integración OPC-UA" },
    { i:"thermo",k:"Control térmico ±0.5 °C", d:"Manejadora de aire con HEPA H14 y deshumidificación opcional" },
    { i:"shield",k:"Apertura frontal “chamber type”", d:"Acceso pleno al tambor para limpieza CIP y cambio de formato" },
    { i:"cog",   k:"Variador de frecuencia en motor principal", d:"Servomotor 22–32 kW · giro inverso para descarga asistida" },
  ] : [
    { i:"drum",  k:"316L stainless perforated drum",  d:"Ø 1.2 m · uniform perforation for optimal cross-flow drying" },
    { i:"spray", k:"Multi-gun spray system",            d:"3–5 anti-drip nozzles · independent pressure and flow control" },
    { i:"panel", k:"15\" HMI · 200-recipe storage",     d:"User audit trail, CSV/PDF export, OPC-UA integration" },
    { i:"thermo",k:"±0.5 °C thermal control",           d:"H14 HEPA air handler with optional dehumidification" },
    { i:"shield",k:"Chamber-type front opening",        d:"Full drum access for CIP cleaning and format changeover" },
    { i:"cog",   k:"VFD on main drive",                 d:"22–32 kW servo motor · reverse rotation for assisted discharge" },
  ];

  const benefits = lang === "es" ? [
    { i:"clock",  k:"Cambio de formato ≤ 30 min", d:"Reduce paros entre lotes y campañas multiproducto." },
    { i:"shield", k:"Validación cGMP / FDA 21 CFR Part 11", d:"Documentación IQ/OQ/PQ entregada con la máquina." },
    { i:"leaf",   k:"−18% consumo energético vs generación anterior", d:"Recuperación de calor en el escape y motor IE4." },
    { i:"users",  k:"Operación con un solo técnico por turno", d:"Recetas pre-cargadas, alarmas predictivas, mantenimiento guiado." },
    { i:"check",  k:"Repetibilidad de recubrimiento ±2%", d:"Uniformidad lote a lote validada en estudios DoE." },
    { i:"cog",    k:"Compatibilidad con tabletas 4–22 mm", d:"Una sola máquina para mini-tablets, comprimidos y caplets." },
  ] : [
    { i:"clock",  k:"Changeover ≤ 30 min", d:"Cuts downtime between batches and multi-product campaigns." },
    { i:"shield", k:"cGMP / FDA 21 CFR Part 11 validation", d:"IQ/OQ/PQ documentation shipped with the machine." },
    { i:"leaf",   k:"−18% energy use vs previous generation", d:"Exhaust heat recovery and IE4 motor." },
    { i:"users",  k:"Single-technician operation per shift", d:"Pre-loaded recipes, predictive alarms, guided maintenance." },
    { i:"check",  k:"Coating repeatability ±2%", d:"Batch-to-batch uniformity validated by DoE studies." },
    { i:"cog",    k:"4–22 mm tablet compatibility", d:"One machine for mini-tablets, regular tablets and caplets." },
  ];

  const Card = ({ item, kind }) => (
    <div className="card hover lift" style={{ padding:"22px", display:"flex", flexDirection:"column", gap:"10px" }}>
      <div style={{
        width:"40px", height:"40px", borderRadius:"8px",
        background: kind==="b" ? "color-mix(in oklab, var(--accent) 14%, transparent)" : "rgba(255,255,255,.04)",
        color: kind==="b" ? "var(--accent)" : "var(--fg-2)",
        display:"flex", alignItems:"center", justifyContent:"center",
        border: kind==="b" ? "1px solid color-mix(in oklab, var(--accent) 35%, transparent)" : "1px solid var(--line-2)",
      }}>
        <Icon name={item.i} size={20}/>
      </div>
      <h4 style={{ margin:"4px 0 0", fontSize:"15.5px", fontWeight:600, lineHeight:1.3 }}>{item.k}</h4>
      <p style={{ margin:0, color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.5 }}>{item.d}</p>
    </div>
  );

  const Header = ({ tag, title, desc, color }) => (
    <div style={{ marginBottom:"24px" }}>
      <div style={{
        display:"inline-flex", alignItems:"center", gap:"8px",
        padding:"6px 12px", borderRadius:"999px",
        border:`1px solid ${color}`, color,
        fontFamily:"var(--font-mono)", fontSize:"11px", letterSpacing:".12em", textTransform:"uppercase",
      }}>{tag}</div>
      <h3 className="h3" style={{ margin:"14px 0 6px" }}>{title}</h3>
      <p style={{ color:"var(--fg-2)", margin:0, fontSize:"14px", maxWidth:"42ch" }}>{desc}</p>
    </div>
  );

  return (
    <section id="features" className="section" style={{ background:"var(--bg-2)" }}>
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.features.num}</div>
            <h2 className="h2">{t.sections.features.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.features.lead}</p>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"40px" }}>
          <div>
            <Header tag={t.common.features} title={lang==="es" ? "Lo que la máquina es." : "What the machine is."} desc={lang==="es" ? "Componentes, materiales y arquitectura — datos verificables por ingeniería." : "Components, materials, and architecture — engineering-verifiable."} color="var(--fg-2)"/>
            <div className="grid" style={{ gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
              {features.map((f,i) => <Card key={i} item={f} kind="f"/>)}
            </div>
          </div>
          <div>
            <Header tag={t.common.benefits} title={lang==="es" ? "Lo que tu planta gana." : "What your plant gains."} desc={lang==="es" ? "Resultados operativos medibles — lo que cambia el lunes en piso." : "Operational outcomes — what shifts on the plant floor on Monday."} color="var(--accent)"/>
            <div className="grid" style={{ gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
              {benefits.map((b,i) => <Card key={i} item={b} kind="b"/>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Features = Features;

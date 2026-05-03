// specs.jsx — tabs por modelo + tabla + diagrama anotado + dual layout (table | grid)
const Specs = ({ t, lang, layout = "table" }) => {
  const models = [
    { id:"TC-100", name:"TC-100", tier:lang==="es"?"Laboratorio":"Lab",
      rows:[
        { k:t.common.batch,    v:"6–12 kg" },
        { k:t.common.capacity, v:"15 L" },
        { k:t.common.airflow,  v:"800 m³/h" },
        { k:t.common.power,    v:"7.5 kW" },
        { k:t.common.temp,     v:"75 °C" },
        { k:t.common.footprint,v:"1.4 × 1.0 m" },
        { k:t.common.weight,   v:"480 kg" },
      ] },
    { id:"TC-300", name:"TC-300", tier:lang==="es"?"Producción":"Production",
      rows:[
        { k:t.common.batch,    v:"60–300 kg" },
        { k:t.common.capacity, v:"320 L" },
        { k:t.common.airflow,  v:"4,500 m³/h" },
        { k:t.common.power,    v:"32 kW" },
        { k:t.common.temp,     v:"85 °C" },
        { k:t.common.footprint,v:"2.4 × 1.85 m" },
        { k:t.common.weight,   v:"2,150 kg" },
      ] },
    { id:"TC-600", name:"TC-600", tier:lang==="es"?"Alta capacidad":"High capacity",
      rows:[
        { k:t.common.batch,    v:"180–600 kg" },
        { k:t.common.capacity, v:"650 L" },
        { k:t.common.airflow,  v:"9,200 m³/h" },
        { k:t.common.power,    v:"55 kW" },
        { k:t.common.temp,     v:"90 °C" },
        { k:t.common.footprint,v:"3.2 × 2.4 m" },
        { k:t.common.weight,   v:"4,800 kg" },
      ] },
  ];
  const [active, setActive] = React.useState("TC-300");
  const cur = models.find(m => m.id === active);

  return (
    <section id="specs" className="section">
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.specs.num}</div>
            <h2 className="h2">{t.sections.specs.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.specs.lead}</p>
          </div>
        </div>

        {/* tabs */}
        <div style={{ display:"flex", gap:"0", border:"1px solid var(--line-2)", borderRadius:"var(--r-md)", padding:"6px", marginBottom:"32px", maxWidth:"680px" }}>
          {models.map(m => (
            <button key={m.id} onClick={()=>setActive(m.id)} style={{
              flex:1, padding:"14px 18px",
              background: active===m.id ? "var(--accent)" : "transparent",
              color: active===m.id ? "#fff" : "var(--fg-2)",
              border:"none", borderRadius:"var(--r-sm)", cursor:"pointer",
              fontFamily:"var(--font-mono)", fontSize:"12px", letterSpacing:".08em", textTransform:"uppercase", fontWeight:600,
              display:"flex", flexDirection:"column", alignItems:"flex-start", gap:"3px",
            }}>
              <span>{m.name}</span>
              <span style={{ fontSize:"10px", opacity:.75, fontWeight:400 }}>{m.tier}</span>
            </button>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1.1fr 1fr", gap:"40px", alignItems:"start" }}>
          {/* table or grid */}
          <div>
            {layout === "table" && (
              <div className="card" style={{ overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"14px" }}>
                  <thead>
                    <tr style={{ background:"var(--bg-3)" }}>
                      <th style={{ textAlign:"left", padding:"14px 20px", fontFamily:"var(--font-mono)", fontSize:"11px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase", fontWeight:500 }}>{lang==="es"?"Parámetro":"Parameter"}</th>
                      <th style={{ textAlign:"right", padding:"14px 20px", fontFamily:"var(--font-mono)", fontSize:"11px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase", fontWeight:500 }}>{cur.id}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cur.rows.map((r, i) => (
                      <tr key={i} style={{ borderTop:"1px solid var(--line)" }}>
                        <td style={{ padding:"16px 20px", color:"var(--fg-2)" }}>{r.k}</td>
                        <td style={{ padding:"16px 20px", textAlign:"right", fontFamily:"var(--font-mono)", color:"var(--fg)", fontWeight:500 }}>{r.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {layout === "grid" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
                {cur.rows.map((r,i) => {
                  const ic = ["drum","gauge","fan","cog","thermo","ruler","cog"][i] || "cog";
                  return (
                    <div key={i} className="card" style={{ padding:"18px" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
                        <Icon name={ic} size={18} color="var(--fg-3)"/>
                        <span className="mono" style={{ fontSize:"10px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase" }}>{r.k}</span>
                      </div>
                      <div className="mono" style={{ fontSize:"22px", fontWeight:600, letterSpacing:"-0.01em" }}>{r.v}</div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* downloads */}
            <div style={{ display:"flex", gap:"10px", marginTop:"20px", flexWrap:"wrap" }}>
              <button className="btn btn-ghost btn-sm"><Icon name="download" size={14}/>{lang==="es"?"Ficha técnica PDF":"Datasheet PDF"}</button>
              <button className="btn btn-ghost btn-sm"><Icon name="doc" size={14}/>{lang==="es"?"Plano dimensional DWG":"Dimensional drawing DWG"}</button>
              <button className="btn btn-ghost btn-sm"><Icon name="doc" size={14}/>{lang==="es"?"Modelo 3D STEP":"3D model STEP"}</button>
            </div>
          </div>

          {/* annotated diagram */}
          <div>
            <TabletCoaterSchematic label={`${cur.id} · ${cur.tier.toUpperCase()}`} view="annotated" showCallouts/>
            <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".1em", marginTop:"12px", textTransform:"uppercase" }}>
              {lang==="es" ? "Esquema de referencia · No a escala" : "Reference schematic · Not to scale"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.Specs = Specs;

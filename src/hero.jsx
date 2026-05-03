// hero.jsx — three layout variants
const Hero = ({ t, variant = "split", onOpenQuote }) => {
  const Stat = ({ k, v, l }) => (
    <div key={k} style={{ borderTop:"1px solid var(--line-2)", paddingTop:"14px" }}>
      <div className="mono" style={{ fontSize:"22px", fontWeight:600, color:"var(--fg)", letterSpacing:"-0.01em" }}>{v}</div>
      <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginTop:"4px" }}>{l}</div>
    </div>
  );

  const stats = [
    { k:"1", v:t.hero.stat1, l:t.hero.stat1l },
    { k:"2", v:t.hero.stat2, l:t.hero.stat2l },
    { k:"3", v:t.hero.stat3, l:t.hero.stat3l },
    { k:"4", v:t.hero.stat4, l:t.hero.stat4l },
  ];

  const Eyebrow = () => (
    <div className="chip" style={{ marginBottom:"24px" }}>
      <span className="dot"/>{t.hero.eyebrow}
    </div>
  );

  const Title = () => (
    <h1 className="display" style={{ margin:"0 0 22px", color:"var(--fg)" }}>
      {t.hero.title}<br/>
      <span style={{ color:"var(--accent)" }}>{t.hero.titleAccent}</span>
    </h1>
  );

  const Sub = () => <p className="lead" style={{ margin:"0 0 32px" }}>{t.hero.sub}</p>;

  const CTAs = () => (
    <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
      <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>{t.hero.cta1} <Icon name="arrow" size={15}/></button>
      <button className="btn btn-ghost btn-lg" onClick={()=>{
        // download datasheet — fake
        alert(t.hero.cta2 + " — TC-Series.pdf (demo)");
      }}><Icon name="download" size={15}/>{t.hero.cta2}</button>
    </div>
  );

  // ── variant: split (default classic B2B)
  if (variant === "split") {
    return (
      <section style={{ paddingTop:"40px", paddingBottom:"var(--pad-y)" }}>
        <div className="container phero-grid">
          <div>
            <Eyebrow/><Title/><Sub/><CTAs/>
            <div className="phero-stats">
              {stats.map(Stat)}
            </div>
          </div>
          <div>
            <TabletCoaterSchematic label="TC-300 · CHAMBER TYPE" view="front"/>
          </div>
        </div>
      </section>
    );
  }

  // ── variant: centered
  if (variant === "centered") {
    return (
      <section style={{ paddingTop:"40px", paddingBottom:"var(--pad-y)" }}>
        <div className="container" style={{ textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center" }}>
          <Eyebrow/>
          <h1 className="display" style={{ margin:"0 0 22px", maxWidth:"14ch" }}>
            {t.hero.title} <span style={{ color:"var(--accent)" }}>{t.hero.titleAccent}</span>
          </h1>
          <p className="lead" style={{ textAlign:"center", margin:"0 auto 32px" }}>{t.hero.sub}</p>
          <div style={{ display:"flex", gap:"12px", flexWrap:"wrap", justifyContent:"center" }}>
            <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>{t.hero.cta1} <Icon name="arrow" size={15}/></button>
            <button className="btn btn-ghost btn-lg"><Icon name="download" size={15}/>{t.hero.cta2}</button>
          </div>
          <div style={{ width:"100%", maxWidth:"1100px", marginTop:"56px" }}>
            <TabletCoaterSchematic label="TC-300 · CHAMBER TYPE" view="front"/>
          </div>
          <div style={{ width:"100%" }} className="phero-stats">
            {stats.map(Stat)}
          </div>
        </div>
      </section>
    );
  }

  // ── variant: diagonal — text overlapping schematic with annotated callouts
  return (
    <section style={{ paddingTop:"40px", paddingBottom:"var(--pad-y)", position:"relative" }}>
      <div className="container">
        <Eyebrow/>
        <div className="phero-diag">
          <div>
            <Title/><Sub/><CTAs/>
          </div>
          <div style={{ paddingTop:"30px" }}>
            <div style={{ borderLeft:"1px solid var(--line-2)", paddingLeft:"20px" }}>
              <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".16em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"14px" }}>Spec sheet · TC-300</div>
              {[
                { k: t.common.batch, v: "60–300 kg" },
                { k: t.common.airflow, v: "4,500 m³/h" },
                { k: t.common.power, v: "32 kW" },
                { k: t.common.temp, v: "85 °C ± 0.5" },
                { k: t.common.footprint, v: "2.4 × 1.85 m" },
              ].map((r,i) => (
                <div key={i} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--line)", fontSize:"13.5px" }}>
                  <span style={{ color:"var(--fg-3)" }} className="mono">{r.k}</span>
                  <span className="mono" style={{ color:"var(--fg)", fontWeight:500 }}>{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop:"40px" }}>
          <TabletCoaterSchematic label="TC-300 · CHAMBER TYPE" view="annotated" showCallouts/>
        </div>
        <div className="phero-stats" style={{ marginTop:"32px" }}>
          {stats.map(Stat)}
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;

// quote.jsx — inline form + modal version
const QuoteForm = ({ t, lang, compact = false }) => {
  const [sent, setSent] = React.useState(false);
  if (sent) {
    return (
      <div style={{ padding:"32px", textAlign:"center" }}>
        <div style={{ width:"56px", height:"56px", borderRadius:"50%", background:"color-mix(in oklab, var(--accent) 18%, transparent)", color:"var(--accent)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
          <Icon name="check" size={26}/>
        </div>
        <h3 className="h3" style={{ margin:"0 0 8px" }}>{lang==="es"?"Solicitud recibida":"Request received"}</h3>
        <p style={{ color:"var(--fg-2)", margin:0 }}>
          {lang==="es"?"Un ingeniero de aplicaciones te contactará en 24 h.":"An applications engineer will contact you within 24 h."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={e=>{e.preventDefault(); setSent(true);}} style={{ display:"flex", flexDirection:"column", gap:"16px" }}>
      <div className="grid" style={{ gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap:"14px" }}>
        <div>
          <label className="label-sm">{lang==="es"?"Nombre":"Full name"}*</label>
          <input className="input" required placeholder={lang==="es"?"Ing. Ana López":"Eng. Ana López"}/>
        </div>
        <div>
          <label className="label-sm">{lang==="es"?"Empresa":"Company"}*</label>
          <input className="input" required placeholder="Genfarma S.A. de C.V."/>
        </div>
        <div>
          <label className="label-sm">Email*</label>
          <input className="input" type="email" required placeholder="ana.lopez@empresa.com"/>
        </div>
        <div>
          <label className="label-sm">{lang==="es"?"Teléfono":"Phone"}</label>
          <input className="input" placeholder="+52 55 1234 5678"/>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap:"14px" }}>
        <div>
          <label className="label-sm">{lang==="es"?"Modelo de interés":"Model of interest"}</label>
          <select className="select" defaultValue="TC-300">
            <option>TC-100 ({lang==="es"?"Lab":"Lab"})</option>
            <option>TC-300 ({lang==="es"?"Producción":"Production"})</option>
            <option>TC-600 ({lang==="es"?"Alta capacidad":"High capacity"})</option>
            <option>{lang==="es"?"No estoy seguro · necesito asesoría":"Not sure · need advice"}</option>
          </select>
        </div>
        <div>
          <label className="label-sm">{lang==="es"?"Industria":"Industry"}</label>
          <select className="select">
            <option>{lang==="es"?"Farmacéutica":"Pharmaceutical"}</option>
            <option>{lang==="es"?"Nutracéuticos":"Nutraceuticals"}</option>
            <option>{lang==="es"?"Alimentos":"Food"}</option>
            <option>{lang==="es"?"Cosméticos":"Cosmetics"}</option>
            <option>{lang==="es"?"Otro":"Other"}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label-sm">{lang==="es"?"Cuéntanos sobre tu producto y proyecto":"Tell us about your product and project"}</label>
        <textarea className="textarea" rows="4" placeholder={lang==="es"?"Producto, tamaño de lote objetivo, cronograma, requisitos regulatorios…":"Product, target batch size, timeline, regulatory requirements…"}/>
      </div>

      <div style={{ display:"flex", alignItems:"center", gap:"10px", color:"var(--fg-3)", fontSize:"12px" }}>
        <input type="checkbox" required id="privacy" style={{ accentColor:"var(--accent)" }}/>
        <label htmlFor="privacy">{lang==="es"?"Acepto el aviso de privacidad y el tratamiento de mis datos.":"I accept the privacy notice and data processing terms."}</label>
      </div>

      <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
        <button type="submit" className="btn btn-primary btn-lg">{lang==="es"?"Enviar solicitud":"Submit request"} <Icon name="arrow" size={14}/></button>
        <button type="button" className="btn btn-ghost btn-lg"><Icon name="download" size={14}/>{lang==="es"?"Descargar ficha técnica":"Download datasheet"}</button>
      </div>

      <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em", marginTop:"4px" }}>
        {lang==="es"?"Respuesta en 48 h hábiles · Propuesta técnica completa":"Reply within 48 business hours · Full technical proposal"}
      </div>
    </form>
  );
};

const QuoteSection = ({ t, lang }) => {
  return (
    <section id="quote" className="section" style={{ background:"var(--bg-2)" }}>
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.quote.num}</div>
            <h2 className="h2">{t.sections.quote.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.quote.lead}</p>
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 360px", gap:"40px" }}>
          <div className="card" style={{ padding:"36px" }}>
            <QuoteForm t={t} lang={lang}/>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div className="card" style={{ padding:"22px" }}>
              <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"10px" }}>{lang==="es"?"O contáctanos directamente":"Or reach us directly"}</div>
              <div style={{ display:"flex", flexDirection:"column", gap:"12px", fontSize:"14px" }}>
                <a href="tel:5552543905" style={{ display:"flex", alignItems:"center", gap:"12px", color:"var(--fg)" }}><Icon name="phone" size={16} color="var(--accent)"/>(55) 5254 3905</a>
                <a href="mailto:info@indumaq.example" style={{ display:"flex", alignItems:"center", gap:"12px", color:"var(--fg)" }}><Icon name="mail" size={16} color="var(--accent)"/>info@indumaq.example</a>
                <div style={{ display:"flex", alignItems:"flex-start", gap:"12px", color:"var(--fg-2)", fontSize:"13px" }}>
                  <Icon name="pin" size={16} color="var(--accent)"/>
                  <span>Av. Industrial 904, Despacho 501<br/>Col. Nápoles, CDMX</span>
                </div>
              </div>
            </div>
            <div className="card" style={{ padding:"22px" }}>
              <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"10px" }}>{lang==="es"?"Documentos":"Documents"}</div>
              <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
                {[
                  { k:lang==="es"?"Ficha técnica TC-Series":"TC-Series datasheet", s:"PDF · 2.4 MB" },
                  { k:lang==="es"?"Catálogo farma 2026":"Pharma catalog 2026",      s:"PDF · 14 MB" },
                  { k:lang==="es"?"Brochure corporativo":"Company brochure",         s:"PDF · 4.1 MB" },
                ].map((d,i)=>(
                  <a key={i} href="#" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom: i<2 ? "1px solid var(--line)" : "none", color:"var(--fg)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                      <Icon name="doc" size={16} color="var(--fg-2)"/>
                      <span style={{ fontSize:"13.5px" }}>{d.k}</span>
                    </div>
                    <span className="mono" style={{ fontSize:"10px", color:"var(--fg-3)", letterSpacing:".06em" }}>{d.s}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const QuoteModal = ({ t, lang, onClose }) => {
  React.useEffect(()=>{
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  },[]);
  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div style={{ padding:"24px 28px 8px", display:"flex", justifyContent:"space-between", alignItems:"center", borderBottom:"1px solid var(--line)" }}>
          <div>
            <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase" }}>
              {lang==="es"?"Solicitar cotización":"Request quote"}
            </div>
            <h3 className="h3" style={{ margin:"4px 0 14px" }}>{lang==="es"?"Cuéntanos sobre tu proyecto":"Tell us about your project"}</h3>
          </div>
          <button onClick={onClose} style={{ background:"transparent", border:"none", color:"var(--fg-2)", cursor:"pointer" }}>
            <Icon name="x" size={22}/>
          </button>
        </div>
        <div style={{ padding:"24px 28px 28px" }}>
          <QuoteForm t={t} lang={lang} compact/>
        </div>
      </div>
    </div>
  );
};

window.QuoteSection = QuoteSection;
window.QuoteModal = QuoteModal;

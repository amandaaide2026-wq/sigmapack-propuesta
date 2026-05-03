// footer.jsx
const Footer = ({ t, lang }) => {
  const cols = lang==="es" ? [
    { h:"Maquinaria por industria", links:["Farma & Nutracéuticos","Cosméticos & Cuidado Personal","Bebidas & Alimentos","Química & Cuidado del Hogar","Wet Wipes"] },
    { h:"Línea farmacéutica", links:["Recubridora de tabletas","Tableteadoras","Granulador de lecho fluidizado","Blisteadoras","Llenadoras de cápsulas","Ver todos los productos →"] },
    { h:"Servicios", links:["Calificación IQ/OQ/PQ","Mantenimiento y refacciones","Capacitación a operadores","Retrofits y modernización","Validación de procesos"] },
    { h:"Compañía", links:["Sobre nosotros","Casos de éxito","Blog técnico","Noticias","Aviso de privacidad","Trabaja con nosotros"] },
  ] : [
    { h:"Industries", links:["Pharma & Nutraceuticals","Cosmetics & Personal Care","Food & Beverage","Chemical & Home Care","Wet Wipes"] },
    { h:"Pharma line", links:["Tablet coater","Tablet presses","Fluid bed granulator","Blister machines","Capsule fillers","See all products →"] },
    { h:"Services", links:["IQ/OQ/PQ qualification","Maintenance and parts","Operator training","Retrofits and upgrades","Process validation"] },
    { h:"Company", links:["About us","Case studies","Technical blog","News","Privacy notice","Careers"] },
  ];

  return (
    <footer style={{ background:"var(--bg)", borderTop:"1px solid var(--line)", paddingTop:"80px", paddingBottom:"32px" }}>
      <div className="container">
        {/* CTA strip */}
        <div style={{ background:"linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 65%, #000))", borderRadius:"var(--r-md)", padding:"40px 48px", display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:"24px", marginBottom:"72px" }}>
          <div style={{ maxWidth:"56ch" }}>
            <h3 className="h3" style={{ margin:"0 0 8px", color:"#fff" }}>{lang==="es"?"¿Listo para escalar tu línea de recubrimiento?":"Ready to scale your coating line?"}</h3>
            <p style={{ color:"rgba(255,255,255,.85)", margin:0, fontSize:"15px" }}>{lang==="es"?"Habla con un ingeniero de aplicaciones. Sin compromiso, sin formularios eternos.":"Talk to an applications engineer. No strings, no endless forms."}</p>
          </div>
          <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
            <a href="#quote" className="btn btn-lg" style={{ background:"#fff", color:"var(--accent)" }}>{lang==="es"?"Cotizar":"Get a quote"} <Icon name="arrow" size={14}/></a>
            <a href="tel:5552543905" className="btn btn-lg" style={{ background:"rgba(255,255,255,.12)", color:"#fff", border:"1px solid rgba(255,255,255,.3)" }}><Icon name="phone" size={14}/>(55) 5254 3905</a>
          </div>
        </div>

        {/* Cols */}
        <div className="grid" style={{ gridTemplateColumns:"1.4fr 1fr 1fr 1fr 1fr", gap:"40px", marginBottom:"56px" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"20px" }}>
              <img src="assets/sigmapack-symbol.png" alt="Sigmapack" width="38" height="38"/>
              <span style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:"20px", letterSpacing:"-0.02em" }}>sigmapack</span>
            </div>
            <p style={{ color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.6, marginBottom:"20px" }}>
              {lang==="es"
                ? "Desde 2002, su mejor aliado para la importación de maquinaria de marcas de prestigio mundial y alto desempeño para proceso, acondicionamiento y empaque."
                : "Since 2002, your best ally for importing world-class, high-performance machinery for processing, conditioning, and packaging."}
            </p>
            <div style={{ display:"flex", gap:"8px" }}>
              {[{i:"linkedin"},{i:"fb"},{i:"yt"}].map((s,i)=>(
                <a key={i} href="#" style={{ width:"34px", height:"34px", borderRadius:"6px", border:"1px solid var(--line-2)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--fg-2)" }}>
                  <Icon name={s.i} size={15}/>
                </a>
              ))}
            </div>
          </div>

          {cols.map((c,i)=>(
            <div key={i}>
              <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"16px" }}>{c.h}</div>
              <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:"10px" }}>
                {c.links.map((l,j)=>(
                  <li key={j}><a href="#" style={{ color:"var(--fg-2)", fontSize:"13px", lineHeight:1.4 }}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* contact strip */}
        <div className="grid" style={{ gridTemplateColumns:"1fr 1fr 1fr", gap:"24px", padding:"24px 0", borderTop:"1px solid var(--line)", borderBottom:"1px solid var(--line)", marginBottom:"32px" }}>
          <div>
            <div className="mono" style={{ fontSize:"10px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"6px" }}>{lang==="es"?"Teléfono":"Phone"}</div>
            <a href="tel:5552543905" style={{ fontFamily:"var(--font-mono)", fontSize:"14px", color:"var(--fg)", display:"block" }}>(55) 5254 3905</a>
            <a href="tel:5552541475" style={{ fontFamily:"var(--font-mono)", fontSize:"14px", color:"var(--fg-2)", display:"block" }}>(55) 5254 1475</a>
          </div>
          <div>
            <div className="mono" style={{ fontSize:"10px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"6px" }}>Email</div>
            <a href="mailto:info@indumaq.example" style={{ fontFamily:"var(--font-mono)", fontSize:"14px", color:"var(--fg)" }}>info@indumaq.example</a>
          </div>
          <div>
            <div className="mono" style={{ fontSize:"10px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginBottom:"6px" }}>{lang==="es"?"Oficina central":"Headquarters"}</div>
            <span style={{ fontSize:"13px", color:"var(--fg-2)", lineHeight:1.4 }}>Av. Industrial 904 · Col. Nápoles<br/>Benito Juárez, CDMX 03810</span>
          </div>
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:"16px" }}>
          <div className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em" }}>© 2026 INDUMAQ S.A. de C.V. · {lang==="es"?"Todos los derechos reservados":"All rights reserved"}</div>
          <div style={{ display:"flex", gap:"24px" }}>
            <a href="#" className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em" }}>{lang==="es"?"Aviso de privacidad":"Privacy"}</a>
            <a href="#" className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em" }}>{lang==="es"?"Términos":"Terms"}</a>
            <a href="#" className="mono" style={{ fontSize:"11px", color:"var(--fg-3)", letterSpacing:".06em" }}>{lang==="es"?"Mapa del sitio":"Sitemap"}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

window.Footer = Footer;

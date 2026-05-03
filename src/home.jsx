// home.jsx — site-wide landing
const Home = () => {
  const stats = [
    { v:">23",  l:"Años Ininterrumpidos Operando" },
    { v:">300", l:"Máquinas Entregadas y Funcionando" },
    { v:">150", l:"Clientes en México y América Latina" },
    { v:">180", l:"Pedidos de Refacciones Entregados Anualmente" },
    { v:">120", l:"Incidencias de Servicio Técnico Atendidas Anualmente" },
  ];
  const featured = [
    { k:"Recubridora de tabletas",  ind:"Farma",     href:"#", i:"drum" },
    { k:"Tableteadora automática",  ind:"Farma",     href:"#", i:"pill" },
    { k:"Llenadora de aerosoles",   ind:"Cosméticos",href:"#", i:"spray" },
    { k:"Blisteadora farmacéutica", ind:"Farma",     href:"#", i:"panel" },
    { k:"Envasadora de sobres",     ind:"Alimentos", href:"#", i:"flask" },
    { k:"Estuchadora automática",   ind:"Química",   href:"#", i:"doc" },
  ];
  const services = [
    { k:"Equipos de alto desempeño",          d:"Equipos y maquinaria de alto desempeño y prestigio a nivel mundial." },
    { k:"Ingenieros de ventas expertos",       d:"Ingenieros de ventas expertos y dedicados para atenderle de forma personalizada." },
    { k:"Gestión personalizada",               d:"Seguimiento a la evolución de su proyecto, desde la orden de compra hasta la entrega." },
    { k:"Logística internacional",             d:"Servicio especializado de tráfico y logística para la importación y entrega desde la planta del fabricante hasta sus instalaciones." },
    { k:"Técnicos certificados",               d:"Atención de eventualidades, mantenimiento preventivo, y capacitación con validez oficial para su personal." },
    { k:"Refacciones originales",              d:"Venta y entrega puerta a puerta de refacciones originales." },
  ];

  return (
    <>
      <SiteNav current="home"/>
      <main>
        {/* HERO */}
        <section className="home-hero" style={{ padding:"80px 0 var(--pad-y)" }}>
          <div className="container hero-grid">
            <div>
              <div className="chip" style={{ marginBottom:"24px" }}><span className="dot"/>Sigmapack · Desde 2002</div>
              <h1 className="display" style={{ margin:"0 0 16px" }}>Maquinaria de<br/>alto desempeño<br/>para <span style={{ color:"var(--accent-2)" }}>proceso</span>,<br/><span style={{ color:"var(--accent-2)" }}>acondicionamiento</span><br/>y <span style={{ color:"var(--accent-2)" }}>empaque</span>.</h1>
              <p style={{ margin:"0 0 12px", fontSize:"clamp(17px,1.3vw,21px)", fontWeight:700, color:"var(--fg)" }}>Somos la mejor opción para sus proyectos de crecimiento y automatización de la producción.</p>
              <p className="lead" style={{ margin:"0 0 32px" }}>Desde el año 2002 somos su mejor aliado para la importación de maquinaria de marcas de prestigio mundial y alto desempeño; para el proceso, acondicionamiento y empaque de una amplia gama de productos de consumo, para las industrias Farmacéutica y Nutracéutica, Cosmética y Cuidado Personal, Química y Cuidado del Hogar, Bebidas y Alimentos.</p>
              <div className="hero-actions" style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
                <a className="btn btn-primary btn-lg" href="Catalog Pharma.html">Explorar catálogo <Icon name="arrow" size={15}/></a>
                <a className="btn btn-ghost btn-lg" href="#contact"><Icon name="phone" size={15}/>Hablar con un ingeniero</a>
              </div>
              <div className="hero-stats">
                {stats.map((s,i)=>(
                  <div key={i} style={{ borderTop:"1px solid var(--line-2)", paddingTop:"14px" }}>
                    <div className="mono" style={{ fontSize:"22px", fontWeight:600 }}>{s.v}</div>
                    <div className="mono" style={{ fontSize:"10.5px", letterSpacing:".14em", color:"var(--fg-3)", textTransform:"uppercase", marginTop:"4px" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-img">
              <img
                src="assets/inox-fer.png"
                alt="Maquinaria industrial Sigmapack"
                style={{
                  width:"100%",
                  height:"auto",
                  objectFit:"contain",
                  filter:"drop-shadow(0 32px 64px rgba(241,44,72,.2)) drop-shadow(0 8px 24px rgba(0,0,0,.7))",
                }}
              />
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="section" style={{ background:"var(--bg-2)" }}>
          <div className="container">
            <div className="sec-head">
              <div className="sh-left">
                <div className="sh-num">01 — Industrias</div>
                <h2 className="h2">Cinco industrias. Una arquitectura de soporte.</h2>
                <p className="lead" style={{ marginTop:"14px" }}>Cada industria con su propia lógica regulatoria, materiales y limpieza. Catálogo independiente por sector, ingeniería y servicio integrados.</p>
              </div>
            </div>
            <div className="grid grid-3 keep-2-mobile">
              {INDUSTRIES.map((ind,i)=>{
                const icon = ["pill","drop","fork","cog","leaf"][i];
                return (
                  <a key={ind.id} href={ind.href} className="card hover lift" style={{ padding:"32px", display:"flex", flexDirection:"column", gap:"14px", minHeight:"220px" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                      <div style={{ width:"44px", height:"44px", borderRadius:"8px", border:"1px solid var(--line-2)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--accent)" }}>
                        <Icon name={icon} size={22}/>
                      </div>
                      <span className="mono" style={{ fontSize:"10px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase" }}>{ind.sub}</span>
                    </div>
                    <h3 style={{ margin:"4px 0 0", fontSize:"22px", fontFamily:"var(--font-display)", fontWeight:600, letterSpacing:"-0.01em" }}>{ind.k}</h3>
                    <span style={{ marginTop:"auto", display:"inline-flex", alignItems:"center", gap:"8px", color:"var(--accent)", fontSize:"13px", fontWeight:600 }}>Ver catálogo <Icon name="arrow" size={13}/></span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section className="section">
          <div className="container">
            <div className="sec-head">
              <div className="sh-left">
                <div className="sh-num">02 — Equipos destacados</div>
                <h2 className="h2">Lo más solicitado por nuestros clientes.</h2>
              </div>
              <a className="btn btn-ghost btn-sm" href="Catalog Pharma.html">Ver todo el catálogo <Icon name="arrow" size={13}/></a>
            </div>
            <div className="grid grid-3 keep-2-mobile">
              {featured.map((p,i)=>(
                <a key={i} href={p.href} className="card hover lift" style={{ padding:0, overflow:"hidden", display:"flex", flexDirection:"column" }}>
                  <div className="ph" style={{ aspectRatio:"4/3", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon name={p.i} size={56} color="var(--fg-2)"/>
                    <span className="ph-corner">{String(i+1).padStart(2,"0")}</span>
                  </div>
                  <div style={{ padding:"20px" }}>
                    <span className="mono" style={{ fontSize:"10px", letterSpacing:".12em", color:"var(--fg-3)", textTransform:"uppercase" }}>{p.ind}</span>
                    <h4 style={{ margin:"6px 0 0", fontSize:"16px", fontFamily:"var(--font-display)", fontWeight:600 }}>{p.k}</h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section dotgrid" style={{ borderTop:"1px solid var(--line)", borderBottom:"1px solid var(--line)" }}>
          <div className="container">
            <div className="sec-head">
              <div className="sh-left">
                <div className="sh-num">03 — Servicios</div>
                <h2 className="h2">No solo vendemos. Acompañamos.</h2>
              </div>
            </div>
            <div className="grid grid-3 keep-2-mobile">
              {services.map((s,i)=>(
                <div key={i} className="card" style={{ padding:"26px" }}>
                  <span className="mono" style={{ fontSize:"11px", color:"var(--accent)", letterSpacing:".14em", fontWeight:600 }}>{String(i+1).padStart(2,"0")}</span>
                  <h4 style={{ margin:"14px 0 8px", fontSize:"16px", fontFamily:"var(--font-display)", fontWeight:600 }}>{s.k}</h4>
                  <p style={{ margin:0, color:"var(--fg-2)", fontSize:"13.5px", lineHeight:1.55 }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="section">
          <div className="container">
            <div className="cta-panel" style={{ background:"linear-gradient(135deg, var(--accent), color-mix(in oklab, var(--accent) 65%, #000))", borderRadius:"var(--r-md)", padding:"56px", display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:"24px" }}>
              <div style={{ maxWidth:"56ch" }}>
                <h3 className="h2" style={{ margin:"0 0 12px", color:"#fff" }}>¡Con experiencia, equipos de alto desempeño y resultados reales, en Sigmapack satisfacemos grandes expectativas. Compruébelo!</h3>
                <p style={{ color:"rgba(255,255,255,.85)", margin:0, fontSize:"16px" }}>Hable con un ingeniero de ventas — atención personalizada para su proyecto de crecimiento y automatización.</p>
              </div>
              <div className="cta-actions" style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
                <a href="mailto:info1@sigmapack.com.mx" className="btn btn-lg" style={{ background:"#fff", color:"var(--accent)" }}>Enviar mensaje <Icon name="arrow" size={14}/></a>
                <a href="tel:5552543905" className="btn btn-lg" style={{ background:"rgba(255,255,255,.12)", color:"#fff", border:"1px solid rgba(255,255,255,.3)" }}><Icon name="phone" size={14}/>(55) 5254 3905</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter/>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<Home/>);

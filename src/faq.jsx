// faq.jsx — collapsible technical FAQ
const FAQ = ({ t, lang }) => {
  const items = lang==="es" ? [
    { q:"¿Cumple con cGMP y FDA 21 CFR Part 11?", a:"Sí. Toda la TC-Series se entrega con documentación IQ/OQ/PQ, trazabilidad por usuario y firmas electrónicas validables. La construcción es 316L con acabado sanitario Ra ≤ 0.4 µm en zonas de contacto." },
    { q:"¿Qué solventes admite el sistema?", a:"Acuoso, hidroalcohólico y orgánico. La versión ATEX permite operación con etanol, isopropanol y acetona con sistema de inertización por nitrógeno y monitoreo LEL." },
    { q:"¿Cuánto tarda un cambio de formato?", a:"Entre 25 y 30 minutos para el mismo tamaño de tableta y 45–55 minutos cambiando geometría. La apertura chamber-type permite acceso pleno al tambor sin herramientas." },
    { q:"¿Qué requisitos de servicios necesita?", a:"Aire comprimido seco a 6 bar, agua purificada para CIP (opcional), suministro eléctrico 380–480 V trifásico y exhausto a sistema de tratamiento de aire (incluido o externo)." },
    { q:"¿Pueden integrarlo a un MES existente?", a:"Sí. Salida estándar OPC-UA y soporte para SQL, REST y MQTT. Integraciones validadas con SAP, Werum PAS-X y SCADA propietarios." },
    { q:"¿Cuál es el plazo de entrega?", a:"TC-100: 12–14 semanas. TC-300: 18–20 semanas. TC-600: 22–26 semanas. Incluye FAT en planta antes del envío y SAT en sitio del cliente." },
  ] : [
    { q:"Is it cGMP and FDA 21 CFR Part 11 compliant?", a:"Yes. The full TC-Series ships with IQ/OQ/PQ documentation, user audit trails, and validated electronic signatures. Construction is 316L with Ra ≤ 0.4 µm sanitary finish on contact areas." },
    { q:"Which solvents does the system support?", a:"Aqueous, hydroalcoholic, and organic. The ATEX version supports ethanol, isopropanol, and acetone operation with nitrogen inerting and LEL monitoring." },
    { q:"How long does a changeover take?", a:"25 to 30 minutes for the same tablet size, and 45–55 minutes when changing geometry. The chamber-type opening provides full drum access tool-free." },
    { q:"What utilities does it need?", a:"Dry compressed air at 6 bar, purified water for CIP (optional), 380–480 V three-phase power, and exhaust to an air treatment system (included or external)." },
    { q:"Can you integrate it into our MES?", a:"Yes. Standard OPC-UA output with SQL, REST, and MQTT support. Validated integrations with SAP, Werum PAS-X, and proprietary SCADA systems." },
    { q:"What is the lead time?", a:"TC-100: 12–14 weeks. TC-300: 18–20 weeks. TC-600: 22–26 weeks. Includes FAT in our plant before shipment and SAT at customer site." },
  ];
  const [open, setOpen] = React.useState(0);

  return (
    <section id="faq" className="section" style={{ background:"var(--bg-2)" }}>
      <div className="container">
        <div className="sec-head">
          <div className="sh-left">
            <div className="sh-num">{t.sections.faq.num}</div>
            <h2 className="h2">{t.sections.faq.title}</h2>
            <p className="lead" style={{ marginTop:"14px" }}>{t.sections.faq.lead}</p>
          </div>
        </div>

        <div style={{ maxWidth:"880px" }}>
          {items.map((f,i)=>{
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderTop:"1px solid var(--line)" }}>
                <button onClick={()=>setOpen(isOpen ? -1 : i)} style={{
                  width:"100%", padding:"22px 0", display:"flex", justifyContent:"space-between", alignItems:"center", gap:"24px",
                  background:"none", border:"none", color:"var(--fg)", cursor:"pointer", textAlign:"left",
                  fontFamily:"var(--font-display)", fontSize:"clamp(16px, 1.4vw, 19px)", fontWeight:600, letterSpacing:"-0.01em",
                }}>
                  <span>{f.q}</span>
                  <span style={{ flexShrink:0, transition:"transform .25s ease", transform: isOpen ? "rotate(180deg)" : "rotate(0)", color:"var(--fg-3)" }}>
                    <Icon name="chevron-down" size={18}/>
                  </span>
                </button>
                <div style={{
                  maxHeight: isOpen ? "300px" : "0",
                  overflow:"hidden", transition:"max-height .35s ease",
                }}>
                  <p style={{ margin:"0 0 22px", color:"var(--fg-2)", fontSize:"14.5px", lineHeight:1.6, maxWidth:"68ch" }}>{f.a}</p>
                </div>
              </div>
            );
          })}
          <div style={{ borderTop:"1px solid var(--line)" }}/>
        </div>
      </div>
    </section>
  );
};

window.FAQ = FAQ;

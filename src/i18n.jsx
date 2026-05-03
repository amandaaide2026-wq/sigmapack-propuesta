// i18n.jsx — bilingual copy ES/EN
const I18N = {
  es: {
    nav: { products: "Productos", industries: "Maquinaria por industria", services: "Servicios", about: "Sobre Nosotros", blog: "Blog", news: "Noticias", magazine: "Revista", contact: "Contacto", quote: "Cotizar", cta: "Solicitar cotización" },
    hero: {
      eyebrow: "Línea farmacéutica · Recubrimiento",
      title: "Recubridora de tabletas",
      titleAccent: "TC-Series",
      sub: "Sistemas de última generación para recubrimiento perforado de tabletas: laboratorio, lotes piloto y producción de alta capacidad — con apertura frontal “chamber type” para mantenimiento simplificado.",
      cta1: "Solicitar cotización",
      cta2: "Descargar ficha técnica",
      stat1: "60–600 kg", stat1l: "Capacidad por lote",
      stat2: "cGMP / FDA", stat2l: "Cumplimiento",
      stat3: "±0.5 °C", stat3l: "Control térmico",
      stat4: "≤ 30 min", stat4l: "Cambio de formato",
    },
    sections: {
      gallery: { num: "01 — Galería", title: "El equipo en operación", lead: "Detalles del tambor perforado, cabina de aspersión, panel HMI y sistema de aire integrado." },
      features: { num: "02 — Diseño", title: "Características y beneficios, separados con claridad.", lead: "Lo técnico y lo operativo, en columnas paralelas. Lo que la máquina hace; lo que tu planta gana." },
      specs: { num: "03 — Especificaciones", title: "Tres modelos. Una arquitectura.", lead: "Selecciona el modelo y compara dimensiones, capacidades y consumos. Toda la información necesaria para validación e ingeniería." },
      process: { num: "04 — Proceso", title: "Recubrimiento perforado, paso a paso.", lead: "Cómo trabaja una TC-Series: del precalentamiento del lecho a la descarga validada." },
      applications: { num: "05 — Aplicaciones", title: "Aplicaciones e industrias.", lead: "Filtra por sector para ver formulaciones, geometrías y requerimientos típicos." },
      calculator: { num: "06 — Dimensionamiento", title: "Calculadora de capacidad estimada.", lead: "Estimación rápida de modelo recomendado y tiempo de ciclo. Para ingeniería de detalle, contáctanos." },
      trust: { num: "07 — Confianza", title: "32 años entregando maquinaria a planta.", lead: "Equipos de proceso y empaque instalados a lo largo de México y Latinoamérica para fabricantes regulados." },
      faq: { num: "08 — Preguntas técnicas", title: "Dudas frecuentes de ingeniería.", lead: "Respuestas a lo que más nos preguntan los gerentes de producción y mantenimiento." },
      related: { num: "09 — Línea completa", title: "Productos relacionados.", lead: "Construye la línea completa de sólidos orales con maquinaria compatible." },
      quote: { num: "10 — Cotización", title: "Solicita una cotización personalizada.", lead: "Cuéntanos sobre tu producto, lote y cronograma. Respondemos con propuesta técnica en 48 horas hábiles." },
    },
    common: {
      benefits: "Beneficios", features: "Características", model: "Modelo", capacity: "Capacidad", batch: "Lote", power: "Potencia", airflow: "Flujo de aire", footprint: "Superficie", weight: "Peso", temp: "Temp. máx.", learn: "Más información",
    }
  },
  en: {
    nav: { products: "Products", industries: "Machinery by industry", services: "Services", about: "About us", blog: "Blog", news: "News", magazine: "Magazine", contact: "Contact", quote: "Get a quote", cta: "Request a quote" },
    hero: {
      eyebrow: "Pharma line · Coating",
      title: "Tablet coater",
      titleAccent: "TC-Series",
      sub: "State-of-the-art perforated coating systems for tablets: lab scale, pilot batches, and high-capacity production — with chamber-type front opening for simplified maintenance.",
      cta1: "Request a quote",
      cta2: "Download datasheet",
      stat1: "60–600 kg", stat1l: "Per batch",
      stat2: "cGMP / FDA", stat2l: "Compliance",
      stat3: "±0.5 °C", stat3l: "Thermal control",
      stat4: "≤ 30 min", stat4l: "Format change",
    },
    sections: {
      gallery: { num: "01 — Gallery", title: "The machine in operation", lead: "Perforated drum, spray cabin, HMI panel, and integrated air handler." },
      features: { num: "02 — Design", title: "Features and benefits, cleanly separated.", lead: "Engineering specs and operational outcomes, side by side." },
      specs: { num: "03 — Specifications", title: "Three models. One architecture.", lead: "Pick a model and compare footprint, capacity and consumption. Everything engineering needs to validate." },
      process: { num: "04 — Process", title: "Perforated coating, step by step.", lead: "How a TC-Series runs: from bed preheat to validated discharge." },
      applications: { num: "05 — Applications", title: "Applications and industries.", lead: "Filter by sector to see formulations, geometries and typical requirements." },
      calculator: { num: "06 — Sizing", title: "Capacity estimator.", lead: "Quick estimate of recommended model and cycle time. Contact us for detailed engineering." },
      trust: { num: "07 — Trust", title: "32 years delivering machinery to the plant.", lead: "Process and packaging equipment installed across Mexico and Latin America for regulated manufacturers." },
      faq: { num: "08 — Engineering FAQ", title: "What production managers ask most.", lead: "Answers we give engineering and maintenance teams every week." },
      related: { num: "09 — Full line", title: "Related products.", lead: "Build the full oral solids line with compatible machinery." },
      quote: { num: "10 — Quote", title: "Request a tailored quote.", lead: "Tell us about your product, batch size and timeline. We reply with a technical proposal in 48 business hours." },
    },
    common: {
      benefits: "Benefits", features: "Features", model: "Model", capacity: "Capacity", batch: "Batch", power: "Power", airflow: "Air flow", footprint: "Footprint", weight: "Weight", temp: "Max temp.", learn: "Learn more",
    }
  }
};

window.I18N = I18N;
window.useI18N = function(lang){ return I18N[lang] || I18N.es; };

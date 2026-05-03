// app.jsx — main shell, tweaks, color theming, modal state
const { useState, useEffect, useMemo } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "lang": "es",
  "dark": true,
  "accent": "#F12C48",
  "hero": "split",
  "specsLayout": "table",
  "density": "regular",
  "typeStyle": "technical"
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  { id:"#F12C48", label:"Sigmapack" },
  { id:"#0B5FA5", label:"Cobalt" },
  { id:"#0891B2", label:"Cyan" },
  { id:"#1E40AF", label:"Indigo" },
  { id:"#DC2626", label:"Signal red" },
  { id:"#16A34A", label:"Industrial green" },
  { id:"#F0B429", label:"Hazard yellow" },
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const lang = t.lang || "es";
  const i18n = useI18N(lang);

  // apply tweaks to <html>
  useEffect(()=>{
    const html = document.documentElement;
    html.dataset.mode = t.dark ? "dark" : "light";
    html.dataset.density = t.density;
    html.dataset.type = t.typeStyle;
    html.style.setProperty("--accent", t.accent);
  }, [t.dark, t.density, t.typeStyle, t.accent]);

  return (
    <>
      <Nav t={i18n} lang={lang} setLang={l=>setTweak("lang", l)} onOpenQuote={()=>setQuoteOpen(true)} dark={t.dark} toggleDark={()=>setTweak("dark", !t.dark)}/>
      <main>
        <Hero t={i18n} variant={t.hero} onOpenQuote={()=>setQuoteOpen(true)}/>
        <Gallery t={i18n}/>
        <Features t={i18n} lang={lang}/>
        <Specs t={i18n} lang={lang} layout={t.specsLayout}/>
        <Process t={i18n} lang={lang}/>
        <Applications t={i18n} lang={lang}/>
        <Calculator t={i18n} lang={lang}/>
        <Trust t={i18n} lang={lang}/>
        <FAQ t={i18n} lang={lang}/>
        <Related t={i18n} lang={lang}/>
        <QuoteSection t={i18n} lang={lang}/>
      </main>
      <Footer t={i18n} lang={lang}/>

      {quoteOpen && <QuoteModal t={i18n} lang={lang} onClose={()=>setQuoteOpen(false)}/>}

      <TweaksPanel>
        <TweakSection label={lang==="es"?"Idioma":"Language"}/>
        <TweakRadio label={lang==="es"?"Idioma":"Language"} value={lang} options={["es","en"]} onChange={v=>setTweak("lang", v)}/>

        <TweakSection label={lang==="es"?"Apariencia":"Appearance"}/>
        <TweakToggle label={lang==="es"?"Modo oscuro":"Dark mode"} value={t.dark} onChange={v=>setTweak("dark", v)}/>
        <TweakSelect label={lang==="es"?"Acento":"Accent"} value={t.accent}
          options={ACCENT_OPTIONS.map(o=>({ value:o.id, label:o.label }))}
          onChange={v=>setTweak("accent", v)}/>
        <TweakRadio label={lang==="es"?"Tipografía":"Type"} value={t.typeStyle}
          options={[{value:"technical", label:lang==="es"?"Técnica":"Technical"},{value:"editorial", label:"Editorial"}]}
          onChange={v=>setTweak("typeStyle", v)}/>
        <TweakRadio label={lang==="es"?"Densidad":"Density"} value={t.density}
          options={["compact","regular","airy"]} onChange={v=>setTweak("density", v)}/>

        <TweakSection label="Hero"/>
        <TweakRadio label="Layout" value={t.hero}
          options={[{value:"split", label:"Split"},{value:"centered", label:"Centered"},{value:"diagonal", label:"Diagram"}]}
          onChange={v=>setTweak("hero", v)}/>

        <TweakSection label="Specs"/>
        <TweakRadio label={lang==="es"?"Presentación":"Layout"} value={t.specsLayout}
          options={[{value:"table", label:lang==="es"?"Tabla":"Table"},{value:"grid", label:"Grid"}]}
          onChange={v=>setTweak("specsLayout", v)}/>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);

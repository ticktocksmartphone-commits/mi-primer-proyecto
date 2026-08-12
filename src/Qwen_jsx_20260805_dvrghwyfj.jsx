// design-canvas.jsx
const DesignCanvas = () => {
  const themes = Object.values(PALETTES);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 80, paddingBottom: 100 }}>
      
      {/* SECTION 01: PORTADAS */}
      <div className="canvas-section">
        <div className="section-title">01 · Portada · 7 Paletas Doctrinales</div>
        <div className="artboard-grid">
          {themes.map(t => (
            <div key={t.id} className="page-wrapper">
              <Cover theme={t} />
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 02: NAVEGACIÓN */}
      <div className="canvas-section">
        <div className="section-title">02 · Navegación · Hub + Anual</div>
        <div className="artboard-grid">
          <div className="page-wrapper"><IndexHub theme={PALETTES.blue} /></div>
          <div className="page-wrapper"><YearlyReading theme={PALETTES.orange} /></div>
        </div>
      </div>

      {/* SECTION 03: MASTERS PRINCIPALES */}
      <div className="canvas-section">
        <div className="section-title">03 · Masters Principales · Mensual, Semanal, Diario</div>
        <div className="artboard-grid">
          <div className="page-wrapper"><MonthlySpread theme={PALETTES.green} /></div>
          <div className="page-wrapper"><WeeklySpread theme={PALETTES.indigo} weekStart={1} /></div>
          <div className="page-wrapper"><WeeklySpread theme={PALETTES.violet} weekStart={0} /></div>
          <div className="page-wrapper"><DailyStudy theme={PALETTES.yellow} /></div>
        </div>
      </div>

      {/* SECTION 04: ESTUDIO PROFUNDO */}
      <div className="canvas-section">
        <div className="section-title">04 · Estudio Profundo · Mapas, Testimonio, Deep Dive</div>
        <div className="artboard-grid">
          <div className="page-wrapper"><DeepDive theme={PALETTES.red} /></div>
          {/* Maps and Testimony reuse Notes/DeepDive structure for demo, would be unique in full build */}
          <div className="page-wrapper"><NotesPage theme={PALETTES.blue} /></div> 
        </div>
      </div>

      {/* SECTION 05: EXTRAS */}
      <div className="canvas-section">
        <div className="section-title">05 · Extras · Notas, Stickers, Hábitos</div>
        <div className="artboard-grid">
          <div className="page-wrapper"><SpiritualHabits theme={PALETTES.green} /></div>
          <div className="page-wrapper"><NotesPage theme={PALETTES.violet} /></div>
          <div className="page-wrapper"><StickerSheet theme={PALETTES.red} /></div>
        </div>
      </div>

      {/* SECTION 06: MOCKUPS ETSY */}
      <div className="canvas-section">
        <div className="section-title">06 · Mockups Etsy · 2000×1500 px</div>
        <div className="artboard-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="mockup-wrapper"><Mockup1Hero /></div>
          <div className="mockup-wrapper"><Mockup2Features /></div>
          <div className="mockup-wrapper"><Mockup3Contents /></div>
          <div className="mockup-wrapper"><Mockup4Themes /></div>
        </div>
      </div>

    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DesignCanvas />);
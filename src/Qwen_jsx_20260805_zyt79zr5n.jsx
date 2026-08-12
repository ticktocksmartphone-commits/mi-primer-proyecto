// mockups.jsx
const Tablet = ({ children, scale = 1, rotation = 0, style = {} }) => (
  <div style={{
    width: 1080, height: 810, background: '#1a1a1a', borderRadius: 38,
    padding: 20, position: 'relative',
    transform: `scale(${scale}) rotate(${rotation}deg)`,
    transformOrigin: 'center center',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
    ...style
  }}>
    {/* Camera Dot */}
    <div style={{ 
      position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
      width: 6, height: 6, borderRadius: '50%', background: '#333' 
    }} />
    
    {/* Screen Content */}
    <div style={{ 
      width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden', 
      background: BASE_COLORS.cream, position: 'relative' 
    }}>
      {children}
    </div>
  </div>
);

const Mockup1Hero = () => (
  <div style={{ 
    width: 2000, height: 1500, background: BASE_COLORS.cream, 
    position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center'
  }}>
    {/* Subtle Rainbow BG */}
    <div style={{
      position: 'absolute', top: '-20%', right: '-10%', width: '80%', height: '80%',
      background: `conic-gradient(from 180deg, 
        ${PALETTES.red.tint}, ${PALETTES.orange.tint}, ${PALETTES.yellow.tint}, 
        ${PALETTES.green.tint}, ${PALETTES.blue.tint}, ${PALETTES.indigo.tint}, ${PALETTES.violet.tint})`,
      filter: 'blur(80px)', opacity: 0.5, borderRadius: '50%'
    }} />

    <div style={{ position: 'relative', zIndex: 10, display: 'flex', width: '100%', padding: '0 120px', gap: 80, alignItems: 'center' }}>
      {/* Left Text */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div style={{ 
          display: 'inline-block', background: '#FFF', padding: '8px 20px', borderRadius: 30,
          border: `1px solid ${PALETTES.blue.mid}`, alignSelf: 'flex-start',
          fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: PALETTES.blue.deep, letterSpacing: '0.05em'
        }}>EDICIÓN HISPANA</div>

        <h1 style={{ fontFamily: FONTS.serif, fontSize: 96, lineHeight: 1.05, color: BASE_COLORS.ink }}>
          Tu compañero<br/>de estudio del<br/>
          <span style={{ fontStyle: 'italic', color: PALETTES.indigo.deep }}>Libro de Mormón</span>
        </h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {['Sin fechar', 'Codificación por colores', 'GoodNotes / Notability', 'Hiperenlazado'].map(pill => (
            <div key={pill} style={{ 
              padding: '10px 20px', borderRadius: 30, background: BASE_COLORS.creamDeep,
              fontFamily: FONTS.sans, fontSize: 16, color: BASE_COLORS.ink2
            }}>{pill}</div>
          ))}
        </div>

        <div style={{ marginTop: 20, fontFamily: FONTS.sans, fontSize: 18, color: BASE_COLORS.ink3 }}>
          1 PDF · 200+ páginas · Acceso de por vida
        </div>
      </div>

      {/* Right Tablets */}
      <div style={{ flex: 1, position: 'relative', height: 900 }}>
        <Tablet scale={0.85} rotation={-5} style={{ position: 'absolute', top: 0, right: 0, zIndex: 1 }}>
          <Cover theme={PALETTES.indigo} />
        </Tablet>
        <Tablet scale={0.9} rotation={3} style={{ position: 'absolute', bottom: 0, left: 0, zIndex: 2 }}>
          <DailyStudy theme={PALETTES.yellow} />
        </Tablet>
        
        {/* Badge */}
        <div style={{
          position: 'absolute', top: 40, left: '40%', zIndex: 10,
          background: PALETTES.red.deep, color: '#FFF', padding: '12px 24px',
          borderRadius: 30, fontFamily: FONTS.sans, fontSize: 16, fontWeight: 700,
          transform: 'rotate(-10deg)', boxShadow: '0 10px 20px rgba(184,74,69,0.3)'
        }}>MÁS VENDIDO · NUEVO</div>
      </div>
    </div>
  </div>
);

const Mockup2Features = () => (
  <div style={{ width: 2000, height: 1500, background: '#FFF', padding: 100, display: 'flex', flexDirection: 'column', gap: 60 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
      <div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: PALETTES.green.deep, marginBottom: 10 }}>02 · CARACTERÍSTICAS</div>
        <h2 style={{ fontFamily: FONTS.serif, fontSize: 64, color: BASE_COLORS.ink }}>Todo lo que necesitas,<br/>sin ruido visual.</h2>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: FONTS.serif, fontSize: 72, fontStyle: 'italic', color: PALETTES.orange.deep }}>200+</div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 16, color: BASE_COLORS.ink3, letterSpacing: '0.1em' }}>PÁGINAS HIPERENLAZADAS</div>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 60, flex: 1 }}>
      {/* Features Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {[
          { title: '7 Temas Doctrinales', desc: 'Codificación por colores con significado teológico profundo.', icon: 'palette', color: PALETTES.red },
          { title: 'Diario de Estudio', desc: 'Espacio sagrado para reflexionar, aplicar y orar diariamente.', icon: 'write', color: PALETTES.yellow },
          { title: 'Trackers Espirituales', desc: 'Visualiza tu progreso en oración, lectura y servicio.', icon: 'check', color: PALETTES.green },
          { title: 'Mapas y Líneas de Tiempo', desc: 'Contextualiza geográfica e históricamente cada pasaje.', icon: 'grid', color: PALETTES.blue },
          { title: 'Stickers LDS', desc: 'Etiquetas funcionales y decorativas para tu estudio.', icon: 'star', color: PALETTES.violet },
          { title: 'Inicio Lunes y Domingo', desc: 'Flexibilidad total para adaptarse a tu rutina.', icon: 'cal', color: PALETTES.orange }
        ].map((feat, i) => (
          <div key={i} style={{ 
            background: BASE_COLORS.cream, padding: 32, borderRadius: 20,
            border: `1px solid ${BASE_COLORS.line}`, display: 'flex', flexDirection: 'column', gap: 16
          }}>
            <div style={{ 
              width: 56, height: 56, borderRadius: '50%', background: feat.color.tint,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: feat.color.deep
            }}>
              <Icon name={feat.icon === 'palette' ? 'sun' : feat.icon} size={24} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.serif, fontSize: 22, color: BASE_COLORS.ink, marginBottom: 8 }}>{feat.title}</div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 15, color: BASE_COLORS.ink3, lineHeight: 1.5 }}>{feat.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet with Callouts */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Tablet scale={0.75}>
          <IndexHub theme={PALETTES.blue} />
        </Tablet>
        
        {/* Annotation Callouts */}
        {[
          { text: 'Toca cualquier pestaña →', top: '20%', right: '-10%', rot: 5 },
          { text: '10 rutas rápidas de estudio', bottom: '30%', left: '-15%', rot: -3 },
          { text: 'Menú superior siempre visible', top: '5%', left: '10%', rot: 0 }
        ].map((callout, i) => (
          <div key={i} style={{
            position: 'absolute', ...callout,
            background: '#FFF', padding: '12px 20px', borderRadius: 12,
            boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
            fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 16, color: BASE_COLORS.ink,
            transform: `rotate(${callout.rot}deg)`, whiteSpace: 'nowrap', zIndex: 20
          }}>{callout.text}</div>
        ))}
      </div>
    </div>
  </div>
);

const Mockup3Contents = () => (
  <div style={{ width: 2000, height: 1500, background: BASE_COLORS.cream, padding: 80, display: 'flex', flexDirection: 'column', gap: 40 }}>
    <div style={{ textAlign: 'center', marginBottom: 20 }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: PALETTES.indigo.deep, marginBottom: 10 }}>03 · CONTENIDO</div>
      <h2 style={{ fontFamily: FONTS.serif, fontSize: 56, color: BASE_COLORS.ink }}>13 Plantillas Master · 7 Paletas · 60+ Stickers</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
        {Object.values(PALETTES).map(p => (
          <div key={p.id} style={{ width: 40, height: 40, borderRadius: '50%', background: p.mid }} />
        ))}
      </div>
    </div>

    {/* Thumbnails Grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, flex: 1 }}>
      {[
        { comp: Cover, theme: PALETTES.red, label: 'Portada' },
        { comp: IndexHub, theme: PALETTES.blue, label: 'Hub Índice' },
        { comp: YearlyReading, theme: PALETTES.orange, label: 'Anual' },
        { comp: DailyStudy, theme: PALETTES.yellow, label: 'Diario' },
        { comp: MonthlySpread, theme: PALETTES.green, label: 'Mensual' },
        { comp: WeeklySpread, theme: PALETTES.indigo, label: 'Semanal Lun' },
        { comp: WeeklySpread, theme: PALETTES.violet, label: 'Semanal Dom', props: { weekStart: 0 } },
        { comp: SpiritualHabits, theme: PALETTES.green, label: 'Hábitos' },
        { comp: DeepDive, theme: PALETTES.indigo, label: 'Estudio Profundo' },
        { comp: NotesPage, theme: PALETTES.violet, label: 'Notas' },
        { comp: StickerSheet, theme: PALETTES.red, label: 'Stickers' },
        { comp: MonthlySpread, theme: PALETTES.blue, label: 'Finanzas/Bienestar' } // Reusing monthly as placeholder for variety
      ].map((item, i) => (
        <div key={i} style={{ 
          aspectRatio: '4/3', borderRadius: 12, overflow: 'hidden', 
          border: `1px solid ${BASE_COLORS.line}`, position: 'relative',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
        }}>
          {/* Scale content to fit thumbnail */}
          <div style={{ 
            width: 1080, height: 810, transform: 'scale(0.4)', transformOrigin: 'top left',
            position: 'absolute', top: 0, left: 0
          }}>
            <item.comp theme={item.theme} {...(item.props || {})} />
          </div>
          
          {/* Label Overlay */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(255,255,255,0.9)', padding: '8px 12px',
            fontFamily: FONTS.sans, fontSize: 12, fontWeight: 600, color: BASE_COLORS.ink,
            textAlign: 'center', backdropFilter: 'blur(4px)'
          }}>{item.label}</div>
        </div>
      ))}
    </div>
  </div>
);

const Mockup4Themes = () => (
  <div style={{ width: 2000, height: 1500, background: '#FFF', padding: 100, display: 'flex', flexDirection: 'column', gap: 60 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 14, color: PALETTES.violet.deep, marginBottom: 10 }}>04 · PALETAS DOCTRINALES</div>
        <h2 style={{ fontFamily: FONTS.serif, fontSize: 64, color: BASE_COLORS.ink, maxWidth: 1200 }}>
          Siete colores, siete caminos<br/>para acercarte al convenio.
        </h2>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{ background: BASE_COLORS.ink, color: '#FFF', padding: '12px 24px', borderRadius: 30, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600 }}>Descarga Inmediata</div>
        <div style={{ border: `1px solid ${BASE_COLORS.line}`, padding: '12px 24px', borderRadius: 30, fontFamily: FONTS.sans, fontSize: 14, fontWeight: 600, color: BASE_COLORS.ink }}>Inicio Lunes y Domingo</div>
      </div>
    </div>

    {/* Pantone Cards */}
    <div style={{ display: 'flex', gap: 24, flex: 1, alignItems: 'center' }}>
      {Object.values(PALETTES).map((p) => (
        <div key={p.id} style={{ 
          flex: 1, background: '#FFF', borderRadius: 16, overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)', border: `1px solid ${BASE_COLORS.line}`,
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ flex: 2, background: p.mid, position: 'relative' }}>
            <div style={{ 
              position: 'absolute', bottom: 20, left: 20, 
              fontFamily: FONTS.mono, fontSize: 12, color: p.ink, opacity: 0.7 
            }}>COVENANT-{p.id.toUpperCase()}</div>
          </div>
          <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
            <div style={{ fontFamily: FONTS.serif, fontSize: 24, fontStyle: 'italic', color: BASE_COLORS.ink }}>{p.name}</div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: BASE_COLORS.ink3, lineHeight: 1.4 }}>
              {p.id === 'red' && 'Representa la sangre expiatoria de Cristo y Su amor infinito.'}
              {p.id === 'orange' && 'Simboliza la voz de los profetas antiguos y modernos.'}
              {p.id === 'yellow' && 'La luz de Cristo que ilumina a todo hombre que viene al mundo.'}
              {p.id === 'green' && 'El crecimiento espiritual que viene de la obediencia.'}
              {p.id === 'blue' && 'Las aguas del bautismo y la compañía del Espíritu Santo.'}
              {p.id === 'indigo' && 'La santidad y majestuosidad de la casa del Señor.'}
              {p.id === 'violet' && 'Los convenios sagrados que nos unen a Dios eternamente.'}
            </div>
          </div>
        </div>
      ))}
    </div>

    <div style={{ textAlign: 'center', fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 20, color: BASE_COLORS.ink3, paddingTop: 20, borderTop: `1px solid ${BASE_COLORS.line}` }}>
      Compatible con GoodNotes 5/6 · Notability · Xodo · CollaNote · Penly
    </div>
  </div>
);

Object.assign(window, { Mockup1Hero, Mockup2Features, Mockup3Contents, Mockup4Themes });
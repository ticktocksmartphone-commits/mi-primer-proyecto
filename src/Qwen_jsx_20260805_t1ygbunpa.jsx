// masters-extras.jsx
const DeepDive = ({ theme }) => (
  <Page theme={theme} tab="templo" currentNav="Temas">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase' }}>Estudio Profundo</div>
          <h2 style={{ fontFamily: FONTS.serif, fontSize: 32, color: BASE_COLORS.ink }}>Análisis de Capítulo</h2>
        </div>
        <VerseRef theme={theme}>Alma 32</VerseRef>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1 }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: theme.tint, padding: 20, borderRadius: 12, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Icon name="pray" size={16} color={theme.deep} />
              <h3 style={{ fontFamily: FONTS.serif, fontSize: 16, color: theme.ink }}>Personajes Clave</h3>
            </div>
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
          </div>

          <div style={{ background: theme.tint, padding: 20, borderRadius: 12, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Icon name="star" size={16} color={theme.deep} />
              <h3 style={{ fontFamily: FONTS.serif, fontSize: 16, color: theme.ink }}>Símbolos y Tipos</h3>
            </div>
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ border: `1px solid ${BASE_COLORS.line}`, padding: 20, borderRadius: 12, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Icon name="shield" size={16} color={theme.deep} />
              <h3 style={{ fontFamily: FONTS.serif, fontSize: 16, color: BASE_COLORS.ink }}>Promesas y Mandamientos</h3>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8 }}>
              <CB themeColor={theme.deep} />
              <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1, height: 20 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 8 }}>
              <CB themeColor={theme.deep} />
              <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1, height: 20 }} />
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <CB themeColor={theme.deep} />
              <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1, height: 20 }} />
            </div>
          </div>

          <div style={{ background: theme.deep, padding: 20, borderRadius: 12, flex: 1, color: '#FFF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Icon name="cross" size={16} color="#FFF" />
              <h3 style={{ fontFamily: FONTS.serif, fontSize: 16 }}>Conexión Cristológica</h3>
            </div>
            <p style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 13, lineHeight: 1.6, opacity: 0.9 }}>
              ¿Cómo testifica este capítulo de Jesucristo y Su expiación infinita?
            </p>
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.3)', height: 24, marginTop: 12 }} />
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.3)', height: 24 }} />
          </div>
        </div>
      </div>
    </div>
  </Page>
);

const SpiritualHabits = ({ theme }) => (
  <Page theme={theme} tab="obediencia" currentNav="Diario">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, height: '100%' }}>
      <div>
        <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase' }}>Tracker Mensual</div>
        <h2 style={{ fontFamily: FONTS.serif, fontSize: 32, color: BASE_COLORS.ink }}>Hábitos Espirituales</h2>
      </div>

      {/* Habit Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {/* Day Numbers Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '180px repeat(31, 1fr)', gap: 2, paddingLeft: 12 }}>
          <div />
          {Array.from({ length: 31 }, (_, i) => (
            <div key={i} style={{ 
              textAlign: 'center', fontFamily: FONTS.mono, fontSize: 9, 
              color: (i+1) % 7 === 0 ? theme.deep : BASE_COLORS.ink3 
            }}>{i+1}</div>
          ))}
        </div>

        {/* Habit Rows */}
        {[
          { name: 'Oración Mañana', icon: 'sun' },
          { name: 'Oración Noche', icon: 'moon' }, // Using star as moon proxy
          { name: 'Lectura Escrituras', icon: 'book' },
          { name: 'Asistencia Templo', icon: 'temple' },
          { name: 'Servicio al Prójimo', icon: 'heart' },
          { name: 'Ayuno / Ofrenda', icon: 'water' },
          { name: 'Noche de Hogar', icon: 'home' }
        ].map((habit, hIdx) => (
          <div key={hIdx} style={{ 
            display: 'grid', gridTemplateColumns: '180px repeat(31, 1fr)', gap: 2, 
            alignItems: 'center', padding: '8px 12px',
            background: hIdx % 2 === 0 ? theme.tint : 'transparent',
            borderRadius: 6
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon name={habit.icon} size={14} color={theme.deep} />
              <span style={{ fontFamily: FONTS.sans, fontSize: 12, fontWeight: 500, color: BASE_COLORS.ink }}>{habit.name}</span>
            </div>
            {Array.from({ length: 31 }, (_, dIdx) => (
              <div key={dIdx} style={{ display: 'flex', justifyContent: 'center' }}>
                <CB on={dIdx < 12 + hIdx} themeColor={theme.deep} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Mood/Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${BASE_COLORS.line}` }}>
        <p style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 14, color: theme.ink }}>
          "Pequeñas cosas simples traen grandes resultados."
        </p>
        <div style={{ display: 'flex', gap: 12 }}>
          {['😊', '🙏', '😔', '✨', '💪'].map((emoji, i) => (
            <span key={i} style={{ fontSize: 20, opacity: i === 1 ? 1 : 0.4 }}>{emoji}</span>
          ))}
        </div>
      </div>
    </div>
  </Page>
);

const NotesPage = ({ theme }) => (
  <Page theme={theme} tab="convenios" currentNav="Notas">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, height: '100%' }}>
      {/* Lined Side */}
      <div style={{ paddingRight: 20, borderRight: `1px solid ${BASE_COLORS.line}` }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 9, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase', marginBottom: 16 }}>Rayado</div>
        {Array.from({ length: 28 }, (_, i) => (
          <div key={i} style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
        ))}
      </div>
      
      {/* Dotted Side */}
      <div style={{ paddingLeft: 20 }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 9, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase', marginBottom: 16 }}>Punteado</div>
        <div style={{ 
          width: '100%', height: 'calc(100% - 30px)',
          backgroundImage: `radial-gradient(${BASE_COLORS.line} 1px, transparent 1px)`,
          backgroundSize: '18px 18px'
        }} />
      </div>
    </div>
  </Page>
);

const StickerSheet = ({ theme }) => (
  <Page theme={theme} tab="luz" currentNav="Notas" showGrain={false}>
    <div style={{ padding: 20, height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <h2 style={{ fontFamily: FONTS.serif, fontSize: 28, color: BASE_COLORS.ink }}>Stickers Funcionales</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, flex: 1 }}>
        {/* Banners */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {['HOY LEO', 'CAPÍTULO COMPLETADO', 'JOYITA DOCTRINAL', 'META ALCANZADA'].map(text => (
            <div key={text} style={{ 
              background: theme.deep, color: '#FFF', padding: '8px 16px', borderRadius: 6,
              fontFamily: FONTS.sans, fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textAlign: 'center'
            }}>{text}</div>
          ))}
        </div>

        {/* Icons Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {['book', 'heart', 'temple', 'sun', 'water', 'shield', 'star', 'pray', 'write', 'check', 'dove', 'home'].map(icon => (
            <div key={icon} style={{ 
              width: 48, height: 48, borderRadius: '50%', background: theme.tint,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `1px solid ${theme.mid}`
            }}>
              <Icon name={icon} size={20} color={theme.deep} />
            </div>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignContent: 'start' }}>
          {Object.values(PALETTES).map(p => (
            <div key={p.id} style={{ 
              background: p.mid, color: p.ink, padding: '4px 12px', borderRadius: 20,
              fontFamily: FONTS.mono, fontSize: 9, fontWeight: 600
            }}>{p.name}</div>
          ))}
        </div>

        {/* Emoji Spirits */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', background: '#FFF', borderRadius: 12, border: `1px solid ${BASE_COLORS.line}` }}>
          {['🙏', '✨', '📖', '⛪', '💧', '🕊️'].map(e => <span key={e} style={{ fontSize: 24 }}>{e}</span>)}
        </div>
      </div>
    </div>
  </Page>
);

Object.assign(window, { DeepDive, SpiritualHabits, NotesPage, StickerSheet });
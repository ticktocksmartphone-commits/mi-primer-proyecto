// masters-core.jsx
const IndexHub = ({ theme }) => (
  <Page theme={theme} tab="expiacion" currentNav="Índice">
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, height: '100%' }}>
      {/* Left: Hero & Books Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <div>
          <h2 style={{ fontFamily: FONTS.serif, fontSize: 42, color: BASE_COLORS.ink, marginBottom: 8 }}>Ven, Sígueme</h2>
          <p style={{ fontFamily: FONTS.sans, fontSize: 14, color: BASE_COLORS.ink2, lineHeight: 1.6 }}>
            Tu compañero devocional para estudiar las escrituras con propósito, orden y belleza reverente.
          </p>
        </div>

        <div style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, 
          flex: 1, contentStart: 'start' 
        }}>
          {['1 Nefi', '2 Nefi', 'Jacob', 'Enós', 'Jarom', 'Omni', 'Words of Mormon', 'Mosíah', 'Alma', 'Helamán', '3 Nefi', '4 Nefi', 'Mormón', 'Éter', 'Moroni'].map((book, i) => {
            // Assign doctrinal color based on book theme approximation
            const colors = Object.values(PALETTES);
            const bookTheme = colors[i % colors.length];
            return (
              <div key={book} className="lp-link" style={{
                background: bookTheme.tint, padding: '16px 12px', borderRadius: 8,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                textAlign: 'center', border: `1px solid ${bookTheme.mid}20`
              }}>
                <Icon name="book" size={16} color={bookTheme.deep} style={{ marginBottom: 8 }} />
                <span style={{ fontFamily: FONTS.serif, fontSize: 13, fontWeight: 500, color: bookTheme.ink }}>{book}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Quick Access Directory */}
      <div style={{ 
        background: theme.tint, borderRadius: 16, padding: 32, 
        display: 'flex', flexDirection: 'column', gap: 20 
      }}>
        <h3 style={{ fontFamily: FONTS.serif, fontSize: 24, color: theme.ink, marginBottom: 10 }}>Accesos Rápidos</h3>
        
        {[
          { label: 'Diario de Estudio', icon: 'write', desc: 'Reflexión diaria y aplicación' },
          { label: 'Mapas y Contexto', icon: 'grid', desc: 'Geografía y líneas de tiempo' },
          { label: 'Stickers Funcionales', icon: 'star', desc: 'Marcadores y etiquetas' },
          { label: 'Tracker Espiritual', icon: 'check', desc: 'Hábitos de oración y lectura' },
          { label: 'Estudio Profundo', icon: 'book', desc: 'Análisis capítulo por capítulo' },
          { label: 'Reflexión Testimonial', icon: 'heart', desc: 'Discursos y lecciones' }
        ].map((item, i) => (
          <div key={i} className="lp-link" style={{ 
            display: 'flex', alignItems: 'center', gap: 16, 
            padding: '12px 16px', background: '#FFF', borderRadius: 10,
            border: `1px solid ${theme.mid}30`
          }}>
            <div style={{ 
              width: 36, height: 36, borderRadius: '50%', background: theme.tint, 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: theme.deep
            }}>
              <Icon name={item.icon} size={18} />
            </div>
            <div>
              <div style={{ fontFamily: FONTS.serif, fontSize: 15, fontWeight: 500, color: BASE_COLORS.ink }}>{item.label}</div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 11, color: BASE_COLORS.ink3 }}>{item.desc}</div>
            </div>
            <Icon name="arrowR" size={14} color={theme.mid} style={{ marginLeft: 'auto' }} />
          </div>
        ))}
      </div>
    </div>
  </Page>
);

const YearlyReading = ({ theme }) => (
  <Page theme={theme} tab="profetas" currentNav="Libros">
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 10, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase', marginBottom: 4 }}>Progreso Anual</div>
          <h2 style={{ fontFamily: FONTS.serif, fontSize: 36, color: BASE_COLORS.ink }}>Meta de Lectura 2025</h2>
        </div>
        <VerseRef theme={theme}>Versículo del Año: 1 Nefi 3:7</VerseRef>
      </div>

      {/* Visual Progress Bar */}
      <div style={{ background: BASE_COLORS.creamDeep, height: 24, borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
        <div style={{ 
          width: '35%', height: '100%', 
          background: `linear-gradient(to right, ${PALETTES.red.mid}, ${PALETTES.orange.mid}, ${PALETTES.yellow.mid}, ${PALETTES.green.mid})`,
          borderRadius: 12
        }} />
        <span style={{ 
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          fontFamily: FONTS.mono, fontSize: 10, color: BASE_COLORS.ink2 
        }}>35% Completado</span>
      </div>

      {/* Books Tracker Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, flex: 1 }}>
        {['1 Nefi', '2 Nefi', 'Jacob', 'Enós', 'Jarom', 'Omni', 'WofM', 'Mosíah', 'Alma', 'Helamán', '3 Nefi', '4 Nefi', 'Mormón', 'Éter', 'Moroni'].map((book, i) => (
          <div key={book} style={{ 
            border: `1px solid ${BASE_COLORS.line}`, borderRadius: 8, padding: 12,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
          }}>
            <span style={{ fontFamily: FONTS.serif, fontSize: 13, fontWeight: 500 }}>{book}</span>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <CB on={i < 5} themeColor={theme.deep} />
            </div>
          </div>
        ))}
      </div>

      {/* Testimony Space */}
      <div style={{ background: theme.tint, borderRadius: 12, padding: 24, marginTop: 'auto' }}>
        <h3 style={{ fontFamily: FONTS.serif, fontSize: 18, color: theme.ink, marginBottom: 12 }}>Mi Testimonio este Año</h3>
        <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
        <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
        <div style={{ borderBottom: `1px dashed ${theme.mid}`, height: 24 }} />
      </div>
    </div>
  </Page>
);

const MonthlySpread = ({ theme }) => (
  <Page theme={theme} tab="obediencia" currentNav="Diario">
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 30, height: '100%' }}>
      {/* Calendar Side */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
          <h2 style={{ fontFamily: FONTS.serif, fontSize: 32, color: BASE_COLORS.ink }}>Enero</h2>
          <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: BASE_COLORS.ink3 }}>2025</span>
        </div>
        
        {/* Days Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
          {['L','M','M','J','V','S','D'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontFamily: FONTS.sans, fontSize: 10, fontWeight: 600, color: BASE_COLORS.ink3 }}>{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, flex: 1 }}>
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 2; // Offset for demo
            const isValid = day > 0 && day <= 31;
            const isToday = day === 15;
            return (
              <div key={i} style={{ 
                background: isToday ? theme.tint : 'transparent',
                border: isToday ? `1px solid ${theme.mid}` : `1px solid ${BASE_COLORS.line}20`,
                borderRadius: 6, padding: 6, position: 'relative',
                opacity: isValid ? 1 : 0.3
              }}>
                <span style={{ 
                  fontFamily: FONTS.serif, fontSize: 14, 
                  color: isToday ? theme.deep : BASE_COLORS.ink,
                  fontWeight: isToday ? 600 : 400
                }}>{isValid ? day : ''}</span>
                {/* Sample Event Pill */}
                {day === 5 && <div style={{ 
                  marginTop: 4, background: theme.mid, color: theme.ink,
                  fontSize: 8, padding: '2px 4px', borderRadius: 3, whiteSpace: 'nowrap', overflow: 'hidden'
                }}>Ayuno</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Focus & Habits Side */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ background: theme.tint, padding: 20, borderRadius: 12 }}>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase', marginBottom: 6 }}>Foco Doctrinal</div>
          <p style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 16, color: theme.ink, lineHeight: 1.4 }}>
            "La fe en Jesucristo es el primer principio del evangelio y el fundamento de nuestra esperanza."
          </p>
        </div>

        <div>
          <h3 style={{ fontFamily: FONTS.serif, fontSize: 18, marginBottom: 12, color: BASE_COLORS.ink }}>Plan de Lectura</h3>
          {['1 Nefi 1-7', '1 Nefi 8-15', '1 Nefi 16-22', '2 Nefi 1-5', '2 Nefi 6-10'].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <CB on={i < 2} themeColor={theme.deep} />
              <span style={{ fontFamily: FONTS.sans, fontSize: 13, color: BASE_COLORS.ink2 }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <h3 style={{ fontFamily: FONTS.serif, fontSize: 18, marginBottom: 12, color: BASE_COLORS.ink }}>Hábito Diario</h3>
          <div style={{ display: 'flex', gap: 4 }}>
            {Array.from({ length: 31 }, (_, i) => (
              <div key={i} style={{ 
                flex: 1, height: 24, borderRadius: 3,
                background: i < 12 ? theme.deep : BASE_COLORS.creamDeep,
                border: `1px solid ${theme.mid}30`
              }} />
            ))}
          </div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 10, color: BASE_COLORS.ink3, marginTop: 6, textAlign: 'right' }}>
            Oración Matutina · 12/31 días
          </div>
        </div>
      </div>
    </div>
  </Page>
);

const DailyStudy = ({ theme }) => (
  <Page theme={theme} tab="luz" currentNav="Diario">
    <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr 0.8fr', gap: 24, height: '100%' }}>
      {/* Col 1: Context */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 48, fontStyle: 'italic', color: theme.deep, lineHeight: 1 }}>15</div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 12, color: BASE_COLORS.ink3, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Miércoles · Enero</div>
        </div>
        
        <div style={{ background: theme.tint, padding: 16, borderRadius: 10 }}>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: theme.ink, marginBottom: 8, textTransform: 'uppercase' }}>Pasaje Leído</div>
          <VerseRef theme={theme}>1 Nefi 3:7</VerseRef>
          <p style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 13, color: theme.ink, lineHeight: 1.5, marginTop: 8 }}>
            "Y sucederá que yo, Nefi, haré lo que el Señor ha mandado..."
          </p>
        </div>

        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 8, textTransform: 'uppercase' }}>Contexto Histórico</div>
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
        </div>
      </div>

      {/* Col 2: Learning & Application */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, borderLeft: `1px solid ${BASE_COLORS.line}`, borderRight: `1px solid ${BASE_COLORS.line}`, paddingLeft: 24, paddingRight: 24 }}>
        <div>
          <div style={{ fontFamily: FONTS.serif, fontSize: 18, color: BASE_COLORS.ink, marginBottom: 12 }}>Lo que Aprendo</div>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 28 }} />
          ))}
        </div>

        <div style={{ background: theme.tint, padding: 20, borderRadius: 12, marginTop: 'auto' }}>
          <div style={{ fontFamily: FONTS.serif, fontSize: 18, color: theme.ink, marginBottom: 12 }}>Cómo lo Aplico</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
            <CB themeColor={theme.deep} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, flex: 1, height: 20 }} />
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <CB themeColor={theme.deep} />
            <div style={{ borderBottom: `1px dashed ${theme.mid}`, flex: 1, height: 20 }} />
          </div>
        </div>
      </div>

      {/* Col 3: Prayer & Gratitude */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 8, textTransform: 'uppercase' }}>Oración / Petición</div>
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
          <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 24 }} />
        </div>

        <div>
          <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 8, textTransform: 'uppercase' }}>Gratitud Hoy</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
            <Icon name="heart" size={14} color={theme.deep} />
            <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1 }} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
            <Icon name="heart" size={14} color={theme.deep} />
            <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1 }} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Icon name="heart" size={14} color={theme.deep} />
            <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1 }} />
          </div>
        </div>

        <div style={{ marginTop: 'auto', border: `1px dashed ${BASE_COLORS.line}`, borderRadius: 12, padding: 16, textAlign: 'center' }}>
          <Icon name="write" size={24} color={BASE_COLORS.ink3} style={{ marginBottom: 8 }} />
          <div style={{ fontFamily: FONTS.sans, fontSize: 10, color: BASE_COLORS.ink3 }}>Espacio para bosquejo o símbolo</div>
        </div>
      </div>
    </div>
  </Page>
);

Object.assign(window, { IndexHub, YearlyReading, MonthlySpread, DailyStudy });
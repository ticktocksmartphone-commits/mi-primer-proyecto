// masters-week.jsx
const WeeklySpread = ({ theme, weekStart = 1 }) => {
  const days = weekStart === 1 
    ? ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
    : ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  return (
    <Page theme={theme} tab="espiritu" currentNav="Diario">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: '100%' }}>
        {/* Header with Verse */}
        <div style={{ background: theme.tint, padding: '16px 24px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 9, letterSpacing: '0.1em', color: theme.deep, textTransform: 'uppercase', marginBottom: 4 }}>Semana {weekStart === 1 ? '3' : '4'} · Enero 2025</div>
            <VerseRef theme={theme}>2 Nefi 2:25</VerseRef>
          </div>
          <p style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: 14, color: theme.ink, maxWidth: '50%', textAlign: 'right' }}>
            "Adán cayó para que los hombres existieran; y existen los hombres para que tengan gozo."
          </p>
        </div>

        {/* 7 Day Columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, flex: 1 }}>
          {days.map((day, i) => (
            <div key={day} style={{ 
              display: 'flex', flexDirection: 'column', gap: 8,
              background: '#FFF', border: `1px solid ${BASE_COLORS.line}`, borderRadius: 8, padding: 10
            }}>
              <div style={{ textAlign: 'center', marginBottom: 4 }}>
                <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, textTransform: 'uppercase' }}>{day.slice(0,3)}</div>
                <div style={{ fontFamily: FONTS.serif, fontSize: 20, fontStyle: 'italic', color: theme.deep }}>1{i+3}</div>
              </div>
              
              {/* Lines for notes/tasks */}
              {Array.from({ length: 6 }, (_, j) => (
                <div key={j} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  <CB themeColor={theme.mid} />
                  <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, flex: 1, height: 16 }} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Tracker Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: 16, paddingTop: 12, borderTop: `1px solid ${BASE_COLORS.line}` }}>
          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 6, textTransform: 'uppercase' }}>Capítulos Leídos</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {[1,2,3,4,5].map(n => (
                <div key={n} style={{ 
                  width: 24, height: 24, borderRadius: '50%', 
                  background: n <= 3 ? theme.deep : BASE_COLORS.creamDeep,
                  color: n <= 3 ? '#FFF' : BASE_COLORS.ink3,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: FONTS.mono, fontSize: 9
                }}>{n}</div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 6, textTransform: 'uppercase' }}>Notas de Inspiración</div>
            <div style={{ borderBottom: `1px solid ${BASE_COLORS.line}`, height: 20 }} />
          </div>

          <div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 600, color: BASE_COLORS.ink3, marginBottom: 6, textTransform: 'uppercase' }}>Hábitos Semanales</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['Oración', 'Lectura', 'Templo'].map(h => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <CB on={true} themeColor={theme.deep} />
                  <span style={{ fontFamily: FONTS.sans, fontSize: 9, color: BASE_COLORS.ink2 }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};

Object.assign(window, { WeeklySpread });
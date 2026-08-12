// covers.jsx
const Cover = ({ theme }) => (
  <div style={{
    width: 1080, height: 810, background: BASE_COLORS.cream,
    position: 'relative', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
  }}>
    {/* Grain Texture */}
    <div style={{
      position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none',
      backgroundImage: `radial-gradient(${BASE_COLORS.ink3} 0.5px, transparent 0.5px)`,
      backgroundSize: '20px 20px'
    }} />

    {/* Rainbow Arc Background */}
    <div style={{
      position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)',
      width: '140%', height: '80%', borderRadius: '0 0 50% 50%',
      background: `linear-gradient(to bottom, 
        ${PALETTES.red.tint}, 
        ${PALETTES.orange.tint}, 
        ${PALETTES.yellow.tint}, 
        ${PALETTES.green.tint}, 
        ${PALETTES.blue.tint}, 
        ${PALETTES.indigo.tint}, 
        ${PALETTES.violet.tint})`,
      opacity: 0.6, filter: 'blur(40px)'
    }} />

    {/* Content */}
    <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '70%' }}>
      <div style={{ 
        fontFamily: FONTS.sans, fontSize: '14px', letterSpacing: '0.3em', 
        color: theme.deep, marginBottom: '20px', fontWeight: 600, textTransform: 'uppercase' 
      }}>
        PLANNER DE ESTUDIO DIGITAL
      </div>
      
      <h1 style={{ 
        fontFamily: FONTS.serif, fontSize: '72px', fontWeight: 500, 
        color: BASE_COLORS.ink, lineHeight: 1.1, marginBottom: '10px' 
      }}>
        Libro de Mormón
      </h1>
      
      <div style={{ 
        fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: '32px', 
        color: theme.deep, marginBottom: '60px' 
      }}>
        Ven, Sígueme
      </div>

      <div style={{ 
        display: 'inline-flex', alignItems: 'center', gap: '12px',
        padding: '12px 30px', borderRadius: '40px',
        background: '#FFF', border: `1px solid ${theme.mid}`,
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
      }}>
        <Icon name="book" size={18} color={theme.deep} />
        <span style={{ fontFamily: FONTS.sans, fontSize: '12px', fontWeight: 600, color: BASE_COLORS.ink, letterSpacing: '0.05em' }}>
          EDICIÓN HISPANA · SIN FECHAR
        </span>
      </div>
    </div>

    {/* Decorative Bottom Line */}
    <div style={{
      position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
      width: '200px', height: '3px', borderRadius: '2px',
      background: `linear-gradient(to right, 
        ${PALETTES.red.mid}, ${PALETTES.orange.mid}, ${PALETTES.yellow.mid}, 
        ${PALETTES.green.mid}, ${PALETTES.blue.mid}, ${PALETTES.indigo.mid}, ${PALETTES.violet.mid})`
    }} />
  </div>
);

Object.assign(window, { Cover });
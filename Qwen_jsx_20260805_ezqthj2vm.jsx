// brand.jsx
const { createContext, useContext } = React;

// --- TOKENS ---
const PALETTES = {
  red:    { tint:'#FCEAE9', mid:'#E89A95', deep:'#B84A45', ink:'#7A2E2A', name:'Expiación', id:'red' },
  orange: { tint:'#FEF0E5', mid:'#F0B88A', deep:'#C47A3A', ink:'#854F22', name:'Profetas', id:'orange' },
  yellow: { tint:'#FEF8E0', mid:'#F0DC8A', deep:'#C4A83A', ink:'#856F22', name:'Luz de Cristo', id:'yellow' },
  green:  { tint:'#EAF5EC', mid:'#9AC4A0', deep:'#4A8A55', ink:'#2E5C35', name:'Obediencia', id:'green' },
  blue:   { tint:'#E8F0F8', mid:'#9ABAE8', deep:'#4A7AB8', ink:'#2E4F7A', name:'Espíritu', id:'blue' },
  indigo: { tint:'#ECE8F5', mid:'#A89AE8', deep:'#6A4AB8', ink:'#3F2E7A', name:'Templo', id:'indigo' },
  violet: { tint:'#F5E8F2', mid:'#D89AE0', deep:'#9A4AA8', ink:'#6A2E75', name:'Convenios', id:'violet' }
};

const BASE_COLORS = {
  cream: '#FDFBF7', creamDeep: '#F2EFE6',
  ink: '#2D2A26', ink2: '#5C564E', ink3: '#8F877D', line: '#E0DAD0'
};

const FONTS = {
  serif: "'Playfair Display', serif",
  sans: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace"
};

// --- ICONS SET (SVG Paths) ---
const ICON_PATHS = {
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M4 19.5A2.5 2.5 0 0 0 6.5 22H20V7H6.5C5.12 7 4 5.88 4 4.5v15z",
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  temple: "M3 21h18v-2H3v2zm3-4h12v-2H6v2zm2-4h8v-2H8v2zm2-4h4V7h-4v2zM2 22h20v-1H2v1z", // Abstracted
  sun: "M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",
  water: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  pray: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z", // Simplified abstract
  write: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  check: "M20 6L9 17l-5-5",
  arrowR: "M5 12h14m-7-7l7 7-7 7",
  arrowL: "M19 12H5m7-7l-7 7 7 7",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
  note: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
  cross: "M12 2v20M2 12h20", // Simple cross
  dove: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" // Placeholder circle for abstract dove
};

// --- PRIMITIVES ---

const Icon = ({ name, size = 24, stroke = 1.5, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', ...style }}>
    <path d={ICON_PATHS[name] || ICON_PATHS.star} />
  </svg>
);

const CB = ({ on = false, themeColor = BASE_COLORS.ink }) => (
  <span className={`lp-cb ${on ? 'checked' : ''}`} style={{ borderColor: themeColor, color: themeColor }}></span>
);

const VerseRef = ({ children, theme }) => (
  <span style={{ 
    fontFamily: FONTS.mono, fontSize: '10px', letterSpacing: '-0.02em',
    background: theme.tint, color: theme.ink, padding: '2px 6px', borderRadius: '4px',
    display: 'inline-block', marginRight: '6px'
  }}>{children}</span>
);

const SideTabs = ({ theme, activeTab, side = "right" }) => {
  const tabs = [
    { id: 'expiacion', label: 'EXPIACIÓN', icon: 'heart' },
    { id: 'profetas', label: 'PROFETAS', icon: 'book' },
    { id: 'luz', label: 'LUZ DE CRISTO', icon: 'sun' },
    { id: 'obediencia', label: 'OBEDIENCIA', icon: 'shield' },
    { id: 'espiritu', label: 'ESPÍRITU', icon: 'water' },
    { id: 'templo', label: 'TEMPLO', icon: 'temple' },
    { id: 'convenios', label: 'CONVENIOS', icon: 'star' }
  ];

  return (
    <div style={{
      position: 'absolute', [side]: 0, top: 60, bottom: 0, width: 32,
      display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2px',
      zIndex: 10
    }}>
      {tabs.map(t => (
        <div key={t.id} className="lp-link" style={{
          height: `${100/7}%`, minHeight: '40px', maxHeight: '80px',
          background: t.id === activeTab ? theme.deep : theme.tint,
          color: t.id === activeTab ? '#FFF' : theme.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          writingMode: 'vertical-rl', textOrientation: 'mixed',
          fontSize: '7px', fontFamily: FONTS.sans, fontWeight: 600, letterSpacing: '0.08em',
          borderRadius: side === 'right' ? '4px 0 0 4px' : '0 4px 4px 0',
          transition: 'all 0.2s ease'
        }}>
          <Icon name={t.icon} size={10} stroke={1.5} style={{ marginBottom: 4, transform: 'rotate(-90deg)' }} />
          {t.label}
        </div>
      ))}
    </div>
  );
};

const TopNav = ({ theme, currentNav = 'Diario' }) => {
  const chips = ['Índice', 'Libros', 'Temas', 'Diario', 'Mapas', 'Notas'];
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px 0 40px', borderBottom: `1px solid ${theme.mid}`,
      background: BASE_COLORS.cream, zIndex: 20
    }}>
      <div style={{ fontFamily: FONTS.serif, fontStyle: 'italic', fontSize: '18px', color: theme.deep, fontWeight: 500 }}>
        Covenant Colors
      </div>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        {chips.map(c => (
          <div key={c} className="lp-link" style={{
            fontSize: '9px', fontFamily: FONTS.sans, fontWeight: c === currentNav ? 600 : 400,
            color: c === currentNav ? theme.deep : BASE_COLORS.ink3,
            padding: '4px 10px', borderRadius: '20px',
            background: c === currentNav ? theme.tint : 'transparent',
            textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>{c}</div>
        ))}
      </div>

      <div style={{ 
        fontSize: '8px', fontFamily: FONTS.mono, color: theme.ink, 
        background: theme.tint, padding: '3px 8px', borderRadius: '4px',
        border: `1px solid ${theme.mid}`
      }}>
        SIN FECHAR · {theme.name.toUpperCase()}
      </div>
    </div>
  );
};

const Page = ({ theme, tab, currentNav, padding = 40, children, showGrain = true }) => (
  <div style={{
    width: 1080, height: 810, background: BASE_COLORS.cream,
    position: 'relative', overflow: 'hidden', fontFamily: FONTS.sans, color: BASE_COLORS.ink
  }}>
    {showGrain && <div style={{
      position: 'absolute', inset: 0, opacity: 0.3, pointerEvents: 'none', zIndex: 1,
      backgroundImage: `radial-gradient(${BASE_COLORS.ink3} 0.5px, transparent 0.5px)`,
      backgroundSize: '20px 20px'
    }} />}
    
    <TopNav theme={theme} currentNav={currentNav} />
    <SideTabs theme={theme} activeTab={tab} />
    
    <div style={{
      position: 'absolute', top: 50, left: 0, right: 32, bottom: 0,
      padding: padding, zIndex: 5
    }}>
      {children}
    </div>
  </div>
);

// Export to window for other scripts
Object.assign(window, { 
  PALETTES, BASE_COLORS, FONTS, 
  Icon, CB, VerseRef, SideTabs, TopNav, Page 
});
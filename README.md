# LDM Planner - Web App Interactiva

Planner de estudio digital del Libro de Mormón convertido en una aplicación web autónoma.

## 🚀 Construcción

```bash
npm install && npm run build:planner
```

El archivo HTML resultante se genera en `out/ldm-planner.html`.

## 📁 Estructura de Archivos

```
/workspace/
├── package.json              # Configuración del proyecto
├── build/
│   └── build-planner.mjs     # Script de construcción
├── src/                      # Archivos JSX originales del bundle
│   ├── Qwen_jsx_20260805_ezqthj2vm.jsx   (tokens, primitivos)
│   ├── Qwen_jsx_20260805_icmzs1s69.jsx   (portadas)
│   ├── Qwen_jsx_20260805_wbeiebmnf.jsx   (masters principales)
│   ├── Qwen_jsx_20260805_t1ygbunpa.jsx   (masters extras)
│   └── Qwen_jsx_20260805_i7st7enio.jsx   (semanal)
├── assets/
│   └── fonts/
│       └── fonts-inline.css  # Fuentes cacheadas en base64
├── out/
│   └── ldm-planner.html      # Aplicación web lista para usar (1.01 MB)
└── README.md
```

## 💻 Cómo Usar

1. **Abrir**: Haz doble clic en `out/ldm-planner.html` desde cualquier navegador (Chrome, Safari, Edge).
2. **Navegar**: 
   - Usa el botón "Índice" (casa) para volver al hub principal
   - Flechas ← → del teclado para cambiar entre páginas
   - Los puntos de colores en la toolbar cambian el tema doctrinal
3. **Editar**: 
   - Haz clic en casillas (✓) para marcar/desmarcar
   - Escribe en los campos de texto y áreas de notas
4. **Persistencia**: Todo lo que escribas o marques se guarda automáticamente en localStorage del navegador.
5. **Exportar/Importar**: 
   - Botón "Exportar" descarga un JSON con todos tus datos
   - Botón "Importar" permite cargar ese JSON en otro dispositivo/navegador
6. **Borrar**:
   - "Borrar Pág" elimina los datos de la página actual
   - "Borrar Todo" resetea todo el planner (con confirmación)
7. **Imprimir**: Ctrl/Cmd+P genera un PDF con todas las páginas en tamaño 1080×810 px.

## 🎨 Temas Doctrinales (7 paletas)

| Color | Tema | Significado |
|-------|------|-------------|
| 🔴 Rojo | Expiación | Sangre expiatoria de Cristo |
| 🟠 Naranja | Profetas | Voz de los profetas |
| 🟡 Amarillo | Luz de Cristo | Luz que ilumina a todo hombre |
| 🟢 Verde | Obediencia | Crecimiento espiritual |
| 🔵 Azul | Espíritu | Aguas del bautismo |
| 🟣 Índigo | Templo | Santidad de la casa del Señor |
| 🟣 Violeta | Convenios | Convenios sagrados con Dios |

El tema activo por defecto es **Azul (Espíritu)**. Cambia el tema haciendo clic en los puntos de colores en la toolbar superior.

## 📄 Páginas Incluidas

1. **Portada** - Portada principal del planner
2. **Índice Hub** - Centro de navegación con acceso rápido a libros
3. **Lectura Anual** - Tracker de progreso anual con lista de libros
4. **Mensual** - Vista de calendario mensual con hábitos y plan de lectura
5. **Semanal (Lunes)** - Vista semanal comenzando el lunes
6. **Semanal (Domingo)** - Vista semanal comenzando el domingo
7. **Diario** - Página de estudio diario con contexto, aprendizaje y aplicación
8. **Estudio Profundo** - Análisis capítulo por capítulo
9. **Hábitos Espirituales** - Tracker mensual de hábitos espirituales
10. **Notas** - Página dividida (rayado/punteado) para notas libres

## ⚙️ Características Técnicas

- **Tamaño de página**: 1080 × 810 px (exacto)
- **Fuentes embebidas**: Inter, JetBrains Mono, Playfair Display (woff2 en base64)
- **Cero dependencias externas**: Todo el CSS, JS y fuentes están embebidos
- **localStorage**: Persistencia por nombre de campo (`lp:ldm-planner:<pagina>|<nombre>`)
- **Responsive**: Escalado automático según el viewport del navegador
- **Print-ready**: @page configurado para 1080×810 px con saltos de página

## 🌐 Compatibilidad

- Chrome/Edge (Windows, Mac, Linux, Android)
- Safari (Mac, iPad, iPhone)
- Firefox
- Funciona desde `file://` sin servidor web

## 📝 Cambiar Idioma/Textos

Los textos en español están hardcodeados en los archivos `.jsx` dentro de `src/`. Para cambiar:

1. Edita los literales en los archivos `.jsx` correspondientes
2. Ejecuta `npm run build:planner` nuevamente
3. El nuevo HTML se generará en `out/`

## ⚠️ Notas Importantes

- **StickerSheet excluido**: La hoja de stickers no se incluye porque está diseñada para drag-and-drop en apps de PDF, no para interacción web.
- **Mockups excluidos**: Las imágenes de marketing (Hero, Features, Contents, Themes) no son parte del planner funcional.
- **Sin fechar**: Este planner no tiene fechas predefinidas; úsalo en cualquier año.
- **LocalStorage**: Los datos persisten en el navegador local. Usa Exportar/Importar para respaldar o transferir datos.

## 🛠️ Stack Técnico

- Node.js 18+
- esbuild (bundling JSX)
- React 18 + react-dom/server (renderizado estático)
- Vanilla JS para runtime (navegación, persistencia, temas)

---

**Versión**: 1.0  
**Idioma**: Español  
**Tema por defecto**: Azul (Espíritu)

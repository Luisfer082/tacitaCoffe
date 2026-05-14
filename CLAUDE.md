# 📋 Tacita Café — Landing Page Project
*Project specification & memory for Claude Code · v1.0*

> Este archivo es **project memory** para Claude Code. Se lee automáticamente al iniciar sesión en este directorio. Mantén actualizado cuando cambien decisiones técnicas o de scope.

---



## ⚙️ Stack técnico

| Capa | Tecnología | Versión | Por qué |
|---|---|---|---|
| Framework | React | 18.x | Componente-based, ecosistema |
| Build | Vite | 5.x | Fast HMR, build optimizado |
| Routing | React Router | 6.x | Multi-variante en una sola app |
| Estilos | Tailwind CSS | **3.x** (NO v4) | Stack ya conocido del dev |
| Animación | Framer Motion | latest | Animaciones declarativas |
| Iconos | Lucide React | latest | Consistencia + tree-shaking |
| Fuentes | Google Fonts | via `<link>` | Sin extra build step |
| Deploy | Vercel / Netlify | — | Drop & ship |

**Restricciones:**
- ❌ No TypeScript en esta primera versión (acelerar entrega; agregar en V2 si el cliente firma)
- ❌ No backend, no DB, no CMS — esto es prototipo visual
- ❌ No instalar deps innecesarias (justifica cada `npm install`)
- ✅ Mobile-first siempre
- ✅ WCAG AA mínimo de contraste
- ✅ Lighthouse Performance ≥ 90 en mobile

---

## 🎨 Variantes de diseño

Cada variante debe ser **visualmente distinta** — no son tonos del mismo diseño, son **direcciones creativas diferentes**. Mismo contenido, distinta personalidad.

### Variante A — `Editorial Calm`
- **Vibe:** Minimalista editorial, tipo revista Kinfolk / Cereal
- **Tipografía:** `Fraunces` (display) + `Inter` (body)
- **Paleta:** Crema (#FAF5EC) + cocoa profundo (#2B1810) + un solo acento (oliva muted)
- **Layout:** Mucho whitespace, asimetría sutil, fotos grandes con captions
- **Animación:** Reveals suaves, sin marquees, sin scribbles
- **Personalidad:** "Café de domingo, lectura tranquila"

### Variante B — `Warm & Homey`
- **Vibe:** Artesanal cariñoso, handcrafted, tipo bakery de barrio
- **Tipografía:** `Fraunces` italic + `DM Sans` + `Caveat` (handwritten accents)
- **Paleta:** Crema + cocoa + terracota + miel + sage
- **Layout:** Capas, scribbles SVG decorativos, badges flotantes, marquee
- **Animación:** Float animations, scroll reveals con stagger
- **Personalidad:** "Casa de la abuela, todo se siente hecho a mano"
- **Nota:** Esta variante puede inspirarse en el prototipo HTML que ya existe (ver `/reference/prototype.html` si está adjunto)

### Variante C — `Modern Bistro`
- **Vibe:** Contemporáneo refinado, fotografía-forward, tipo restaurante de Nueva York
- **Tipografía:** `Playfair Display` + `Outfit`
- **Paleta:** Crema + negro + un toque de bronce/dorado (#B08D57)
- **Layout:** Fotos full-bleed, grid editorial, tipografía grande y dramática
- **Animación:** Parallax sutil en hero, hover states sofisticados
- **Personalidad:** "Lugar para ocasión especial, vista al río como protagonista"

---

## 📐 Estructura de secciones (todas las variantes)

Mismas secciones, **distinta interpretación visual** en cada variante:

1. **Nav** — Logo + links (Historia, Menú, Visítanos, Reservar)
2. **Hero** — Nombre + tagline + foto signature + CTA "Reservar mesa"
3. **Sobre nosotros** — Vista al río + historia + diferenciadores
4. **Menú destacado** — 6 ítems signature (de los más mencionados en reseñas: bocoles, plátanos fritos, lattes, capuchino, waffles, cheesecake)
5. **Galería** — Mínimo 6 imágenes (ambiente, comida, vista al río)
6. **Visítanos** — Dirección, horarios, mapa embed o screenshot, teléfono
7. **Reservar** — Botón directo a WhatsApp con mensaje pre-llenado (`https://wa.me/527831691229?text=...`)
8. **Footer** — Redes sociales, contacto, créditos

---

## 📁 Estructura de archivos sugerida

```
tacita-cafe-landing/
├── CLAUDE.md                    ← este archivo
├── RESEARCH.md                  ← investigación del cliente
├── README.md                    ← cómo correr el proyecto
├── package.json
├── vite.config.js
├── tailwind.config.js
├── index.html
├── public/
│   └── images/                  ← assets locales (cuando los haya)
└── src/
    ├── main.jsx                 ← router setup
    ├── App.jsx                  ← layout root, navegación entre variantes
    ├── data/
    │   └── content.js           ← TODA la data del negocio (single source of truth)
    ├── shared/
    │   ├── WhatsAppButton.jsx
    │   ├── useReveal.js         ← hook de scroll reveal
    │   └── icons.jsx
    └── variants/
        ├── variant-a/
        │   ├── index.jsx
        │   ├── Hero.jsx
        │   ├── About.jsx
        │   └── ...
        ├── variant-b/
        │   └── ...
        └── variant-c/
            └── ...
```

**Regla clave:** El contenido vive **una sola vez** en `src/data/content.js`. Las 3 variantes lo consumen igual. Si el cliente pide cambiar el horario, se cambia en UN lugar.

---

## ✅ Acceptance criteria

Antes de marcar este sprint como hecho, verificar:

- [ ] Las 3 variantes corren en rutas separadas: `/variante-a`, `/variante-b`, `/variante-c`
- [ ] Hay un landing `/` que las muestra como cards seleccionables ("Cuál te gusta más?")
- [ ] Todas las variantes son **mobile-responsive** (probadas en 375px, 768px, 1280px)
- [ ] Todos los CTAs de "Reservar" llevan a WhatsApp del cliente con mensaje pre-llenado
- [ ] Tiempos de carga: First Contentful Paint < 1.5s en 4G simulado
- [ ] No hay errores en consola
- [ ] No hay `console.log` en producción
- [ ] El proyecto se construye con `npm run build` sin warnings
- [ ] README incluye instrucciones de cómo desplegar a Vercel
- [ ] Cada variante tiene **personalidad visual distinta** — si tapas el contenido, deben verse diferentes

---

## 🚫 Fuera de scope

Para esta fase de prototipo, **no construir**:

- Backend / API
- Base de datos de reservas
- CMS
- Login / auth
- Sistema de pagos
- Multi-idioma (se agrega en V2 si firman premium)
- Blog / artículos
- Carrito de pedidos online

Si el dev cae en la tentación de "ya que estoy lo hago", **frena**. Esto es prototipo para *cerrar venta*, no producto final.

---

## 🧠 Patrones de trabajo esperados

### Antes de codear
1. Lee `CLAUDE.md` y `RESEARCH.md`
2. Si algo no está claro, **pregunta antes de asumir**
3. Propón un plan con fases concretas (usar TodoWrite)
4. Espera aprobación antes de empezar

### Durante el desarrollo
- Una variante a la vez, completa antes de pasar a la siguiente
- Commit por sección terminada (`feat(variant-a): hero section`)
- Probar en mobile cada componente antes de pasar al siguiente
- Si una decisión técnica tiene >1 opción razonable, **preguntar**

### Al terminar cada variante
- Screenshot mobile + desktop
- Confirmar acceptance criteria
- Mostrar al usuario antes de pasar a la siguiente

---

## 🚀 Bonus: Paralelización con subagents (opcional, avanzado)

Si quieres aprovechar este proyecto para practicar **subagent orchestration** (tema pendiente de tu roadmap), las 3 variantes son un caso perfecto de paralelización:

```
Main agent (orchestrator)
├── Reads CLAUDE.md + RESEARCH.md
├── Sets up project skeleton + shared/data
├── Subagent A → builds variant-a (independent)
├── Subagent B → builds variant-b (independent)
└── Subagent C → builds variant-c (independent)
```

Los 3 trabajan en directorios separados (`src/variants/variant-*/`) sin colisiones. Esto reduce tiempo de espera ~3x.

**Sólo intenta esto si ya hiciste la versión secuencial al menos una vez.** Primero aprende el flujo, luego optimiza. (Esto retoma el deep-dive de subagents que dejaste pendiente — patrón de **parallelization** con shared resources.)

---

## 📌 Comandos comunes

```bash
# Setup inicial
npm create vite@latest tacita-cafe-landing -- --template react
cd tacita-cafe-landing
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom framer-motion lucide-react

# Desarrollo
npm run dev

# Build
npm run build

# Preview build
npm run preview


```

---


*Última actualización: 13 mayo 2026 · Owner: Luis · Versión: 1.0*

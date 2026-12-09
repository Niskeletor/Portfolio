# DESIGN.md — nistall.dev

Fuente de verdad del diseño del portfolio. Cualquier agente (Claude Design, Claude Code u otro) lee este archivo antes de tocar layouts, componentes o estilos. Si algo de aquí choca con una referencia visual, manda este archivo.

---

## 1. Objetivo y público

- **Quién visita:** recruiters EU buscando perfil senior DevOps/SRE en remoto, y CTOs / responsables técnicos de empresas DACH que valoran contratar servicios freelance.
- **Qué deben entender en menos de 10 segundos:** quién soy, qué servicios ofrezco, cuánto cuestan aproximadamente y cómo reservar una llamada.
- **Conversión principal:** reservar la llamada de 30 min (Calendly). Secundaria: descargar CV.
- **Tono visual:** ingeniería demostrable, no espectáculo. Moderno, sobrio, denso en información, rápido.

## 2. Principios

1. **El portfolio es un proyecto de ingeniería en sí mismo**: métricas reales, infraestructura real, despliegue GitOps visible.
2. **Servicios y CTA siempre por encima del scroll.** Lo técnico refuerza la venta, no la sustituye.
3. **Progressive enhancement**: todo el contenido es HTML estático legible sin JavaScript. Las islas interactivas (diagrama, estado) añaden, nunca bloquean.
4. **Movimiento con propósito**: las animaciones guían la lectura; ninguna oculta contenido si falla o si el usuario pide menos movimiento.
5. **Honestidad operacional**: el estado del homelab se muestra como SLO de 30 días, no como semáforo en tiempo real.

## 3. Referencias y dirección elegida

### Dirección elegida — **B — Mission control ligero** (2026-12-09)

De las direcciones exploradas en Claude Design (A, B, C), la elegida es **B — Mission control ligero**. Viva como fuente: `design-export/` (handoff local, no versionado).

Qué define la dirección:
- **Densidad informativa controlada**: cada sección trabaja como un panel de telemetría (kickers mono `SYS-nn`, tablas compactas, grid de 24 px, bordes finos de 1 px).
- **Tipografía única IBM Plex** (Sans + Mono). Sin tipografías de display adicionales; Space Grotesk sigue autoalojada pero ya no entra en `--font-display`.
- **Ámbar como acento puro**: `--color-accent: #e9a23b`, usado solo en CTA, nodo activo del diagrama, bordes amarillos en recuadros de énfasis y la flecha del isotipo. Nunca para fondos amplios ni texto largo.
- **Verde operacional** `#86b88c` y **violeta "Degraded"** `#b48ee0` (diamante) reservados a estados de fiabilidad.
- **Tono monocromo**: iconos del stack vía Simple Icons inline en SVG con `currentColor` (nada multicolor).
- **Franja de estado** fina (64 px) como pulso visible sobre el fold.
- **Placeholders honestos**: números de estado y diagrama se marcan `[VERIFICAR]` hasta que exista `/api/status` (ver `docs/plans/status-api.md`).

### Referencia principal — anthonypaulruiz.com
Trasladado:
- El portfolio como proyecto de ingeniería (pipeline y despliegue visibles en el footer "How this site ships").
- Diagrama interactivo de infraestructura con calidad visual alta (React Flow, no Mermaid — ver §9).
- Integración de métricas reales de monitorización (StatusStrip + Observed-30-days, en placeholder hasta §9/`/api/status`).
- Iconos del stack monocromos vía Simple Icons.
- Aparición progresiva de secciones al hacer scroll (ver §7).
- Conexión explícita homelab ↔ experiencia profesional.

No trasladado:
- La terminal interactiva (xterm.js) ni los titulares tipo `$ whoami` / `$ ls -la`.
- Convertir la web en un dashboard.
- La ausencia de servicios y precios: aquí los servicios son el centro.

### Anti-referencias
- **Estética hacker / Matrix**: verde neón, lluvia de código, glitch, terminal como navegación, prompts `$` en titulares.
- **Estética genérica de IA / SaaS**: degradados violetas, glassmorphism, tarjetas flotantes con glow, sombras luminosas, frases comerciales vacías.
- **Portfolio junior**: barras o porcentajes de habilidades ("Kubernetes 95 %"). Las pruebas son los case studies con cifras.
- **Experiencias inmersivas / 3D** (estilo bruno-simon.com): nadie debe aprender a navegar la web para saber si puede contratarme.

## 4. Lo que NO se toca

- `src/content/**` (MDX de blog y case studies): solo se cambian layouts y componentes que los renderizan.
- Estructura i18n: `/` inglés, `/es/` español. Todo cambio se verifica en ambas.
- Copys de servicios, precios y condiciones (salvo petición explícita).
- Fuentes IBM Plex autoalojadas (OFL) y ausencia de trackers.

## 5. Estructura de la home

Orden propuesto (cambio respecto al actual: Landsraad sube y aparece una franja de estado):

1. Nav (About, Case studies, Services, Landsraad, Experience, Contact, ES)
2. **Hero**: nombre, rol, propuesta de valor en una frase, CTA principal (reservar llamada) + secundario (CV).
3. **Franja de estado operacional** (compacta, una línea en desktop): disponibilidad 30 d del homelab, nodos Ready, apps de Argo CD Synced, fecha de los datos. Enlaza a la sección Landsraad.
4. **Services** con precios y duración, y CTA.
5. **Case studies** (tarjetas con una cifra destacada cada una).
6. **Landsraad**: diagrama interactivo + SLO + enlace a design docs y postmortems.
7. **Stack & edge** con iconos.
8. Work history, certificaciones, contacto.

## 6. Tokens visuales — finales (dirección B)

Fijados en `src/styles/global.css` (`@theme` + `:root`/`:root[data-theme="light"]`). No cambiar aquí sin actualizar los dos sitios.

**Tema oscuro (por defecto)**
- Fondos: `--color-background: #0f1215`, `--color-background-alt: #12161a`, `--color-surface: #151a1e`.
- Bordes: `--color-border: #283037`, `--color-border-strong: #3a444c`.
- Texto: `--color-foreground: #e6e8e7`, `--color-muted-foreground: #a3acb1`, `--color-faint: #5b666e`.
- Acento ámbar (solo): `--color-accent: --color-primary: #e9a23b` (tinta sobre ámbar: `--color-primary-ink: #16110a`).
- Semánticos: `--color-success: #86b88c`, **`--color-degraded: #b48ee0`** (diamante violeta, ver §StatusStrip / Observed), `--color-warning: #d69a67`, `--color-danger: #d97878`, `--color-info: #7ea6c9`.

**Tema claro (`[data-theme="light"]` + fallback `prefers-color-scheme`)**
- Fondos: `#f6f4ef` / `#efede6` / `#faf9f5`.
- Bordes: `#d9d3c6` / `#b7b0a0`.
- Texto: `#16181a` / `#5a6469` / `#8a9096`.
- Acento: `--color-accent: #9a5b16` (tinta `#fbf5e8`).
- Secundario (verdor operativo): `#4e6b3a`. Verde y violeta de estado se mantienen.

**Geometría**
- `--radius-card: 4px`, `--radius-button: 4px`. Sin píldoras.
- Rejilla decorativa: `--grid-size: 24px`; líneas `--grid-line` con opacidad ~0.045 en oscuro, ~0.055 en claro.

**Tipografía**
- `--font-sans: 'IBM Plex Sans'`, `--font-mono: 'IBM Plex Mono'`. `--font-display` apunta a Plex Sans (Space Grotesk queda autoalojada pero fuera de la cascada activa).
- Escalas: H1 `clamp(36px, 5vw, 52px)` / H2 `clamp(32px, 4vw, 40px)` / H3 20–22 px; cuerpo 17 px; mono 11–13 px; kickers 11 px con `letter-spacing: 0.16em`.

**Reglas de uso**
- **Ámbar solo como acento**: CTAs, nodo activo del diagrama, borde de recuadros destacados ("Not sure which one fits?", tarjeta Calendly en Contact), flecha del isotipo. Jamás como fondo amplio ni para texto corrido.
- **Colores de estado reservados**: verde = operativo, violeta diamante = degradado, hueco sin relleno = sin datos. Nunca decorativos.
- **Sombras**: ninguna. La jerarquía se construye con espaciado, borde 1 px y contraste tonal.
- **Contraste**: AA mínimo en ambos temas (cuerpo 17 px sobre fondo pasa holgado; mono 11 px solo para kickers en muted).

## 7. Movimiento

- **Aparición al hacer scroll** con CSS scroll-driven animations (`animation-timeline: view()`), sin librería de JS.
- Regla obligatoria: el estado por defecto del contenido es **visible**. La animación se aplica solo dentro de `@supports (animation-timeline: view())` y dentro de `@media (prefers-reduced-motion: no-preference)`.
- Animaciones cortas (opacidad + desplazamiento de 8–16 px). Nada de rebotes, parallax agresivo ni elementos que entran desde los laterales.
- El hero y la franja de estado **no** se animan al cargar: tienen que estar visibles de inmediato.

## 8. Iconos del stack

- Fuente: Simple Icons (CC0), como SVG inline generado en build. Sin fuentes de iconos ni CDN externos.
- **Monocromo** (color del texto) por defecto; el color de marca solo en hover, si acaso. Evita el efecto "sopa de logos" multicolor.
- Agrupados por categoría (Orquestación, Observabilidad, GitOps/IaC, Edge/Red, Virtualización/Almacenamiento), con nombre en texto junto a cada icono (accesibilidad y escaneo rápido).
- Uso nominativo de marcas: solo para indicar que uso la herramienta.

## 9. Diagrama de infraestructura (Landsraad)

Sustituye a los diagramas Mermaid de la home.

- **Librería**: React Flow (`@xyflow/react`, MIT) como isla de Astro con `client:visible`, para que su JS solo se cargue al llegar a la sección.
- **Datos generados, no dibujados a mano**: un script en el repo de Landsraad exporta un `landsraad-graph.json` (nodos, aristas, capa, descripción) a partir de lo que hay desplegado (Applications de Argo CD, nodos, servicios de edge). Una GitHub Action abre un PR en este repo actualizando `src/data/landsraad-graph.json`. El diagrama cambia por PR, como cualquier otro cambio GitOps.
- **Layout calculado en build** con ELK (`elkjs`, algoritmo `layered`): las posiciones se guardan en el JSON y el cliente no descarga ELK.
- **Saneado**: el JSON no contiene IPs, hostnames internos, puertos ni versiones exactas. Solo nombres funcionales.
- **Solo lectura**: nodos no arrastrables ni conectables; zoom con la rueda y scroll sobre el canvas desactivados para no secuestrar el scroll de la página. Controles de zoom explícitos con botones.
- **Nodos personalizados** por capa (Edge → Ingress → K3s workloads → Storage → Hypervisors), con icono del stack, nombre y una línea de función. Al hacer clic se abre un panel lateral: qué es, por qué está ahí y enlace al design doc o postmortem relevante.
- **Aristas**: flujo de tráfico con animación sutil, desactivada con `prefers-reduced-motion`.
- **Overlay de estado** opcional por nodo, alimentado por `/api/status` (ver `docs/plans/status-api.md`), con colores semánticos.
- **Móvil**: por debajo de ~768 px se muestra una imagen estática (SVG exportado en build) con la misma información y enlace a la versión interactiva. El pan táctil choca con el scroll de la página.
- **Sin JS**: la misma imagen estática dentro de `<noscript>` o como contenido por defecto de la isla.

## 10. Rendimiento y calidad (criterios de aceptación)

- Lighthouse móvil ≥ 95 en Performance, Accessibility, Best Practices y SEO, en `/` y `/es/`.
- La home sin la isla del diagrama no carga React.
- Sin layout shift por la franja de estado: reserva su espacio y muestra placeholder con fecha.
- Navegable por teclado completo, foco visible, landmarks correctos.
- Todo cambio de diseño se hace en una rama y se revisa en el preview deploy antes de llegar a `main`.

## 11. Flujo de trabajo

1. Exploración visual (hero + franja de estado, sección Landsraad, tarjeta de case study + iconos) en 2–3 direcciones.
2. Elegir dirección y fijar los tokens en la sección 6.
3. Implementación en rama `design/v2` respetando la sección 4.
4. Verificación: capturas en 375 px y 1440 px, ambos temas, ambos idiomas; Lighthouse; preview deploy.
5. Merge a `main`.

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

### Dirección vigente — **R7 "Atlantic editorial"** sobre la base B (actualizado 2026-12-11)

La dirección B — *Mission control ligero* (2026-12-09) evolucionó en las rondas R7–R9 hacia un tono más editorial. **Lo que manda hoy es esto** (y coincide con `src/styles/global.css`):

- **Tipografía**: **Fraunces** (variable, OFL, autoalojada) solo para el nombre del hero y los títulos de sección (`.section-title`, en cursiva). **IBM Plex Sans** para texto e **IBM Plex Mono** para cifras, métricas y etiquetas técnicas. Space Grotesk ya no se usa.
- **Color de marca estructural**: verde agua `--color-primary` (oscuro `#5CB6A7`, claro `#1F6E63`). Es el color de los CTA, los enlaces, las pastillas de stack y los trazos de los diagramas. **Nunca se escribe su hex en un componente**: se usa `var(--color-primary)` para que cambie con el tema (el antiguo `--color-sea-green`, que no cambiaba, rompía el contraste en tema claro y se eliminó en R10).
- **Ámbar como acento puntual**: `--color-accent` (oscuro `#D97A2B`, claro `#8F5413`). Como mucho una vez por pantalla: nodo activo del diagrama, el elemento destacado de la flota y la flecha del isotipo.
- **Verde operacional** `#86b88c` y **violeta "Degraded"** `#b48ee0` reservados a estados de fiabilidad.
- **Iconos del stack monocromos**: Simple Icons inline con `currentColor`. Son **decorativos** (`aria-hidden`), porque siempre llevan el nombre en texto al lado.
- **Fondo cartográfico** (puntos, cruces y líneas de rumbo) solo en el hero. Las coordenadas aparecen una sola vez, como texto.
- **Snapshots honestos**: las cifras del homelab son estáticas y aprobadas por el owner, marcadas como *static snapshot · 2026-12*. **No se muestra ningún % de SLO ni de uptime** hasta que exista `/api/status` (ver `docs/plans/status-api.md`).

### Referencia principal — anthonypaulruiz.com
Trasladar:
- El portfolio como proyecto de ingeniería (pipeline y despliegue visibles).
- Diagrama interactivo de infraestructura con calidad visual alta (React Flow, no Mermaid).
- Integración de métricas reales de monitorización.
- Iconos del stack.
- Aparición progresiva de secciones al hacer scroll.
- Conexión explícita homelab ↔ experiencia profesional.

No trasladar:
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

Orden actual (`src/pages/index.astro` y `src/pages/es/index.astro`):

1. Nav (About, Case studies, Services, Stack, Experience, Contact, tema, ES).
2. **Hero**: nombre → **línea de oferta** (qué vendo, a quién y desde cuánto; `hero.offer`) → frase de personalidad → situación actual → CTA principal **"Reservar llamada de 30 min"** + secundario **CV**. Todo visible sin hacer scroll en 1440×900.
3. **Trust zone**: tres cifras + "shipped via GitHub Actions" + frase de Landsraad. Ocupa el sitio de la franja de estado.
4. **Services** con precios y duración, más **Engagement terms** con CTA.
5. **Selected work** (caso destacado + tarjetas; con un número impar de tarjetas, la última ocupa las dos columnas).
6. **Landsraad**: pipeline GitOps, topología, contadores verificados y enlace al case study.
7. **Technical expertise** (stack con iconos).
8. About, Experience, Certifications, Contact.

**Franja de estado (`StatusStrip.astro`)**: está **sin conectar a propósito**. Sus valores (`≈99.9 %` de SLO, `12/12` apps) contradicen el "No uptime % claimed today" de Landsraad y las 11 apps del diagrama. Solo se conecta cuando lea de `/api/status` o con cifras verificadas.

**Pendiente**: el caso destacado tenía un hueco para un extracto de dashboard. Está oculto hasta que exista la captura real anonimizada (claves `projects.grafana.*`).

## 6. Tokens visuales

La fuente de verdad son los tokens de `src/styles/global.css` (`@theme` + `:root` / `[data-theme="light"]` / `prefers-color-scheme`).

- **Tema**: oscuro por defecto, claro disponible (respeta `prefers-color-scheme` y el selector manual).
- **Neutros**: oscuro grafito `#0F1418` / superficie `#171C22`; claro papel `#F4EFE4` / superficie `#EBE4D5`. Sin glassmorphism.
- **Marca**: `--color-primary` (ver §3). **Acento**: `--color-accent`, de forma puntual.
- **Colores semánticos reservados**: `--color-success`, `--color-degraded`, `--color-warning`, solo para estado operacional.
- **Tipografía**: Fraunces (display), IBM Plex Sans (texto, cuerpo ≥ 15–16 px), IBM Plex Mono (cifras).
- **Radios**: 4 px en tarjetas y 6 px en los CTA del hero. Las pastillas `chip-mono` son la única forma de píldora.
- **Sombras**: ninguna; la jerarquía la marcan el espaciado, los bordes de 1 px y el contraste.
- **Contraste**: WCAG 2.1 AA en ambos temas, **verificado con axe-core** (EN/ES × claro/oscuro × 375/1440: 0 violaciones en R10).
- **Tamaño mínimo de enlaces y botones**: 24 px (WCAG 2.2 SC 2.5.8) en nav y footer. Los enlaces dentro de un párrafo están exentos.
- **Regla**: en los componentes no se escriben hex ni `onmouseover` en línea; los estados hover y focus van en CSS (`.nav-link`, `.footer-link`).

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

## 9. Diagramas (React Flow + layout ELK en build)

Estado R10: **implementado** para los 5 diagramas de Landsraad, la variante prod-RAG de observabilidad y fleet-IoT. Ai-alerting (nodo regla) y MCP (barreras superpuestas en %) siguen con posiciones a mano (modo legacy) hasta que se migren.

- **Librería**: React Flow (`@xyflow/react`, MIT) como isla de Astro con `client:visible`.
- **Los datos no llevan coordenadas.** Cada diagrama es un grafo semántico en `src/data/*.ts`: nodos (`service`, `hypervisor` como contenedor con `parentId`) y aristas con tipo (`traffic`, `bypass`, `structural`). La intención de layout se expresa con `data.rank`, que solo indica **orden**: fila o columna en raíz y fila dentro de un contenedor.
- **Layout en build** con ELK (`elkjs`, `layered` + rutas ortogonales): `scripts/layout-diagrams.ts` → `src/data/diagram-layouts.json` (versionado). Se ejecuta en `prebuild`/`predev`, y CI falla con `npm run check:diagrams` si el JSON no está al día. El cliente no descarga ELK.
- **Dos variantes por diagrama**, las dos renderizadas en servidor; CSS muestra la que toca, así que no hay salto de layout al hidratar:
  - `wide` (escritorio): dirección del registro. **Preferir `DOWN`**: la columna del artículo mide ~760 px y una pipeline horizontal de 5+ etapas se encoge hasta ser ilegible.
  - `narrow` (≤ 640 px): **una sola columna**, un nodo por capa en el orden de los datos. Sustituye a la imagen estática que proponía la versión anterior de este apartado.
- **Caja con el tamaño justo**: el contenedor toma el `aspect-ratio` del layout (nada recortado, sin espacio muerto) y la escala máxima es 1.
- **Medida compartida**: `layout/measure.ts` calcula el tamaño de cada nodo igual en el script y en el render. El audit falla si un texto se desborda.
- **Aristas**: solo el tráfico real se anima (verde agua, discontinua y lenta); `bypass` es ámbar discontinua estática; `structural` es punteada gris. Todas llevan flecha. Las etiquetas son píldoras HTML con fondo. Sin animación con `prefers-reduced-motion`.
- **Orden de capas**: aristas < contenedores < nodos (`zIndexMode="manual"`), para que una ruta que entra en un hipervisor no tache su placa.
- **Estados**: `degraded` = rombo violeta (`--color-degraded`); `dormant` = contorno punteado sin relleno (no `opacity`, que rompía el contraste AA); SPOF = badge ámbar bajo la placa.
- **Leyenda automática**: solo aparecen los tipos que el diagrama usa, en EN/ES según `<html lang>`.
- **Solo lectura**: sin arrastrar, conectar, zoom ni pan; puntos de conexión ocultos.
- **Saneado**: sin IPs, hostnames internos, puertos de gestión ni versiones exactas en los datos.

### Reglas aprendidas de ELK (para quien añada diagramas)
1. Una **arista entre dos contenedores** (p. ej. TrueNAS → OpenMediaVault) obliga a que el contenedor destino vaya entero después del origen. Diseña los `rank` contando con ello.
2. Una **etiqueta en una arista** ocupa una capa propia. En aristas entre contenedores o dentro de ellos, mejor pon el dato en el `role` del nodo.
3. Con contenedores, ELK ignora las particiones anidadas: el script convierte los `rank` en aristas invisibles de restricción (`__rank:*`) que no se exportan.
4. Si un contenedor usa `rank`, todos sus hijos deben tenerlo: el script falla en lugar de dibujar algo engañoso.

### Pendiente
- Panel lateral al hacer clic (qué es, por qué está, enlace al doc o postmortem): falta añadir `description`/`href` a los datos.
- Migrar ai-alerting (nodo regla) y MCP (barreras superpuestas en %) al layout ELK.
- Overlay de estado por nodo desde `/api/status`.
- Generar los datos desde el repo de Landsraad (Argo CD Applications, inventario Ansible) y abrir PR aquí.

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

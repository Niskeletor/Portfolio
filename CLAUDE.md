# CLAUDE.md — nistall.dev

Portfolio personal (Astro 6 + Tailwind 4 + MDX, EN en `/` y ES en `/es/`). Lo despliega Cloudflare Workers Builds desde `main`; GitHub Actions solo hace secret scanning y build check.

## Fuente de verdad
- **`DESIGN.md`** manda en diseño: público, tokens, estructura de la home, diagramas (§9). Si un cambio lo contradice, dilo antes de hacerlo. Si se aprueba, actualiza `DESIGN.md` en el mismo commit.
- **Diagramas**: usa la skill `portfolio-diagrams` (`.claude/skills/portfolio-diagrams/SKILL.md`). Los diagramas son datos con layout ELK calculado en build, no dibujos con coordenadas.

## Reglas
1. Colores solo con tokens de `src/styles/global.css` (`var(--color-primary)`…). Nada de hex en componentes ni hover con JS en línea.
2. Antes de corregir, busca la causa raíz (token, componente compartido, dato) y no parchees el síntoma.
3. Primero lista los fallos y riesgos ordenados por gravedad; después cambia.
4. No toques textos de servicios ni precios, ni el MDX de `src/content/**`, sin permiso. Todo cambio va en EN **y** ES.
5. Honestidad: ninguna cifra que el owner no pueda defender; nada de SLO ni uptime hasta que exista `/api/status`.

## Hecho = verificado
Ningún cambio visual está terminado sin:
- `npm run build` sin errores (regenera los layouts de los diagramas en `prebuild`) y `npm run check:diagrams`.
- `npm run audit:diagrams` con el preview levantado (`npx astro preview --port 4321`). Recorre EN/ES × claro/oscuro × 375/1440 y falla si hay scroll horizontal, texto cortado o violaciones WCAG AA. Para la home u otras páginas sin diagramas, pásale la ruta: `node scripts/diagram-audit.mjs /`.
- Mirar las capturas que deja en `/tmp/diagram-audit/`.
- Primera vez en una máquina: `npm i --no-save playwright axe-core && npx playwright install chromium`.

Skills útiles para diseño, en este orden: `design-critique` → `design-system` → `ux-copy` → `accessibility-review`.

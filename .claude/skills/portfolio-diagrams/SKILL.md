---
name: portfolio-diagrams
description: Crear, mejorar, migrar o arreglar los diagramas de arquitectura del portfolio (React Flow + layout ELK calculado en build). Úsala siempre que la tarea toque un diagrama de un case study o de la home — topología, pipeline, flujo de tráfico, observabilidad, GitOps, Landsraad —, los ficheros src/data/*.ts con nodos/aristas, src/components/diagrams/**, src/data/diagram-layouts.json, scripts/layout-diagrams.ts, o cuando falle `npm run check:diagrams`, aunque el usuario solo diga "el diagrama se ve raro", "añade X al esquema" o "haz un dibujo de cómo funciona".
---

# Diagramas del portfolio (React Flow + ELK en build)

Los diagramas de esta web son **datos**, no dibujos. Describes qué hay (nodos, contenedores, aristas con tipo) y en qué orden se lee; ELK calcula posiciones y rutas en build; React Flow solo pinta. Si te encuentras moviendo píxeles a mano, para: casi siempre la respuesta es un `rank` o un cambio en el grafo.

Contexto de diseño (tokens, tono, qué no se toca): `DESIGN.md`, en especial §3 y §9. Léelos si vas a cambiar estilos.

## Mapa de ficheros

| Fichero | Qué es |
|---|---|
| `src/data/<tema>.ts` | **Fuente de verdad**: nodos y aristas de cada diagrama (sin coordenadas en los migrados) |
| `src/components/diagrams/layout/registry.ts` | Qué diagramas usan ELK: `id → { nodes, edges, direction }` |
| `scripts/layout-diagrams.ts` | Ejecuta ELK (variantes `wide` y `narrow`) → `src/data/diagram-layouts.json` |
| `src/data/diagram-layouts.json` | **Generado y versionado**. Nunca a mano: el diff de la PR enseña cómo se movió el diagrama |
| `src/components/diagrams/layout/measure.ts` | Tamaño de cada nodo; lo comparten el script y el render |
| `src/components/diagrams/DiagramShell.tsx` | Render: aplica el layout, z-order, las dos variantes, la leyenda |
| `src/components/diagrams/<Nombre>.tsx` | Envoltorio que se importa en el MDX: `<DiagramShell diagramId="…" …/>` |
| `ElkEdge.tsx`, `Legend.tsx`, `nodes/*`, `diagram.css` | Arista con ruta ELK, leyenda automática, tipos de nodo, estilos |
| `scripts/diagram-audit.mjs` | Verificación visual + accesibilidad (ver "Hecho = verificado") |

Flujo: `data/*.ts` → `registry.ts` → `npm run build:diagrams` → `diagram-layouts.json` → `DiagramShell`.
`prebuild`/`predev` regeneran el JSON y CI ejecuta `npm run check:diagrams`, que falla si el JSON commiteado no coincide con los datos.

## Modelo de datos

```ts
// Nodo hoja
{ id: 'vmagent', type: 'service', position: { x: 0, y: 0 },   // position se ignora si está registrado
  data: { label: 'vmagent', role: 'scrape · remote write', logo: 'victoriametrics', rank: 1 } }

// Contenedor (hipervisor, zona, workspace…) y su hijo
{ id: 'orion', type: 'hypervisor', position: { x: 0, y: 0 },
  data: { label: 'pve-01 · Orion', rackPlate: 'pve-01 · Orion\n62 GB · 5 K3s + NAS', spof: true, rank: 2 } },
{ id: 'nas', parentId: 'orion', extent: 'parent', type: 'service', position: { x: 0, y: 0 },
  data: { label: 'TrueNAS', role: 'ZFS · NFS · CSI', logo: 'truenas', rank: 2 } },

// Arista: el tipo decide el estilo y la leyenda
{ id: 'o-va-vm', source: 'vmagent', target: 'vm', ...edgeOf('traffic') } as Edge
```

- `data.label`: nombre corto. `data.role`: una línea en mono con qué hace o una cifra verificable.
- `data.logo`: slug que **exista** en `src/components/diagrams/logos.ts`. Si no está, añádelo desde `simple-icons` o no pongas logo (no inventes slugs).
- `data.variant: 'edge'`: píldora para actores externos (Visitors, usuario, timer). No muestra `role`.
- `data.status`: `'dormant'` (apagado a propósito) o `'degraded'` (roto o caído ahora). Sin status = activo.
- `data.spof: true` solo en contenedores, y como mucho uno por diagrama: es un mensaje, no decoración.
- Aristas: usa `edgeOf(kind)` (`import { edgeOf } from './landsraad.ts'` en un fichero de datos nuevo; `observability.ts` usa sus constantes `traffic`/`structural`, que equivalen):
  - `traffic`: peticiones o datos del camino principal. Es la única que se anima.
  - `bypass`: rutas alternativas o de emergencia (ámbar, discontinua).
  - `structural`: "depende de", almacenamiento, backup, provisión (punteada gris).

## Orden y layout: `rank`

`rank` expresa **orden**, no posición (0 < 1 < 7 vale igual que 0 < 1 < 2):
- En un nodo raíz o un contenedor: en qué capa va dentro del diagrama (fila si `DOWN`).
- En un hijo de contenedor: en qué fila va dentro de su contenedor.
- Si usas `rank` en un contenedor, **todos** sus hijos lo necesitan. El script falla a propósito si no.
- Varios nodos con el mismo `rank` quedan lado a lado. Úsalo para controlar el ancho: el presupuesto es **~760 px** (columna del artículo). Más o menos 3 nodos de ~210 px por fila.
- Sin `rank`, ELK ordena por las aristas (vale para pipelines simples).

Dirección (`registry.ts`): **usa `DOWN` por defecto**. Una pipeline `RIGHT` de 5+ etapas mide 1200–1500 px y se ve al 50 %. La variante móvil (`narrow`, ≤ 640 px) se genera sola: una columna, un nodo por capa, en orden (rank, posición en el array). Ordena el array en el orden de lectura.

### Cuatro reglas de ELK que no son obvias (las aprendimos rompiendo cosas)
1. **Una arista entre dos contenedores ordena los contenedores completos**: el destino va entero después del origen. Ejemplo: TrueNAS (en Orion) → OpenMediaVault (en Andromeda) obligó a bajar Andromeda a la segunda fila. Si un contenedor "se cae" al fondo, busca aristas que entren en él desde otro contenedor y asígnale un `rank` coherente.
2. **Una etiqueta de arista ocupa una capa entera.** En aristas dentro de contenedores o entre ellos desplaza todo una fila. Pon ese dato en el `role` del nodo ("restic target", "ZFS · NFS · CSI") y reserva las etiquetas para aristas entre nodos raíz ("path 1 · bypass", "urgent").
3. **ELK ignora las particiones anidadas** cuando enruta entre contenedores. El script convierte los `rank` en aristas invisibles `__rank:*`, que no se exportan. Si tocas el script, no rompas eso.
4. **El tamaño lo decide `measure.ts`**, no el CSS. Si cambias tipografía, padding o iconos del nodo, ajusta `measure.ts` y regenera; si no, el texto se corta (el audit lo detecta).

## Patrones HA y antipatrones (las aprendimos en el diagrama test-ha)

El audit no detecta problemas de modelado. Antes de registrar un diagrama HA, piensa con las reglas de ELK en mano:

1. **Dos contenedores que representan "el mismo rol en nodos distintos" NO deben tener aristas directas entre sus hijos.** Un `postgres-primary` (en `pve-a`) → `postgres-replica` (en `pve-b`) basta para que ELK meta `pve-b` entero bajo `pve-a` (regla 1), y la metáfora HA en paralelo se pierde. **Patrón**: sube ese servicio a un **contenedor compartido** en la siguiente capa (`stateful-ha` con `pg-primary` y `pg-replica` dentro); los hipervisores HA quedan limpios del acoplamiento.

2. **Failover entre pares (VRRP, VIP, heartbeat) no se modela como arista bypass direccional entre los pares.** `haproxy-a → haproxy-b` (`label: 'VRRP failover'`) empuja al backup a la capa posterior. **Patrón**: modela el VIP como **nodo raíz** aparte, al que ambos pares apuntan en el mismo rank (`vip → haproxy-a` traffic, `vip → haproxy-b` bypass o traffic degraded). El par queda lado a lado y el VIP es además información real que el lector agradece.

3. **Contenedor vacío = rack-plate rotado letra a letra.** Un `hypervisor` sin hijos cae al ancho mínimo y el `rackPlate` (`white-space: pre-line`) se parte vertical. **Patrón**: añade un hijo placeholder (`cold-ready` con `status: 'dormant'`) que cuente algo real — o usa un `service` plano con `status: 'dormant'` y deja el contenedor sólo para agrupaciones con contenido.

4. **Aristas structural entre hijos del mismo contenedor crean layering dentro del contenedor, aunque les pongas el mismo rank.** `pg-primary → pg-replica` con `structural` dentro de `stateful-ha` apila primary arriba y replica abajo, no en 2 filas de 2. **Patrón**: si quieres lado a lado puro, **omite la arista** y cuenta la relación en el `role` (`leader` / `follower`, `primary` / `replica`). Es el mismo trade que la regla 2 de arriba (ocupa capa), llevado al caso sin label.

## Procedimientos

### Mejorar un diagrama existente
1. Lee los datos y **el texto del artículo** que lo acompaña. El diagrama no puede contradecir la prosa: si discrepan, señálalo al usuario antes de elegir.
2. Diagnostica con capturas (`scripts/diagram-audit.mjs`), no a ojo sobre el código.
3. Cambia el grafo o los `rank`, nunca coordenadas. `npm run build:diagrams` y mira el resumen de tamaños (`wide WxH`): un ancho mayor de ~900 es una señal de alarma.
4. Verifica (abajo) y commitea datos + JSON juntos.

### Crear un diagrama nuevo
1. Datos en `src/data/<tema>.ts` (exporta `xNodes`, `xEdges`); `position: { x: 0, y: 0 }` en todos. Los imports **de runtime** entre ficheros de datos llevan extensión `.ts` (`'./landsraad.ts'`), porque `scripts/layout-diagrams.ts` los carga con Node; los `import type` dan igual. Sin dependencias de navegador en estos ficheros.
2. Registra `'<id>': { nodes, edges, direction: 'DOWN' }` en `registry.ts` (imports relativos **con extensión `.ts`**: el script corre en Node con type stripping).
3. Envoltorio `src/components/diagrams/<Nombre>.tsx`:
   ```tsx
   import DiagramShell from './DiagramShell';
   import { xNodes, xEdges } from '../../data/<tema>';
   import './diagram.css';
   export default function Nombre() {
     return <DiagramShell diagramId="<id>" nodes={xNodes} edges={xEdges} />;
   }
   ```
4. En el MDX: `<figure class="diagram-wrap">` › `diagram-title` › `<div class="diagram-shell"><Nombre client:visible /></div>` › `<figcaption>`. Los MDX de `src/content/**` son contenido del owner (DESIGN.md §4): pide permiso antes de editarlos y hazlo en EN **y** ES.
5. `npm run build:diagrams`, verifica y commitea.

### Migrar un diagrama legacy (posiciones a mano)
Legacy hoy: fleet-IoT, ai-alerting (nodo `ruler`), MCP (barreras superpuestas en % de ancho). Pon `rank` donde la intención no salga de las aristas, regístralo y pasa `diagramId`. Los nodos especiales (`ruler`, `gauge`, `crt-gate`) necesitan su caso en `measure.ts`, y las barreras de MCP pasan a ser contenedores (un workspace = un contenedor) en vez de overlays en %. Compara capturas antes/después: si empeora, no lo migres a medias.

## Vocabulario visual (no lo reinventes)
- Colores solo con tokens (`var(--color-primary)`, `--color-accent`, `--color-degraded`…), nunca hex: rompe el tema claro.
- Solo se anima el tráfico real; nada se mueve con `prefers-reduced-motion`.
- `degraded` = rombo violeta. `dormant` = contorno punteado sin relleno (no uses `opacity`: tira el contraste por debajo de AA).
- z-order: aristas < contenedores < nodos (`zIndexMode="manual"` en `DiagramShell`). Así una ruta nunca tacha la placa de un contenedor.
- La leyenda se genera sola con lo que el diagrama usa, en EN/ES según `<html lang>`. Si añades un tipo de arista o un estado, añádelo también en `Legend.tsx` y en `diagram.css`.

## Honestidad del contenido
- Cada cifra de un `role` tiene que poder defenderse en una entrevista. Si no está en el artículo o en el ground truth del owner, pregunta; no la inventes.
- Sin IPs, hostnames internos, puertos de gestión ni versiones exactas.
- Lo que está roto se marca `degraded`; no se dibuja sano.

## Hecho = verificado
No des un diagrama por terminado sin esto:

```bash
npm run build:diagrams && npm run check:diagrams && npm run build
npx astro preview --port 4321 &
npm run audit:diagrams                    # o solo una página: node scripts/diagram-audit.mjs /case-studies/landsraad/
```

La primera vez en una máquina: `npm i --no-save playwright axe-core && npx playwright install chromium`.

El audit falla (exit 1) si hay scroll horizontal, texto cortado en nodos, una variante ELK vacía o sin aristas, errores de consola o violaciones WCAG AA. Recorre EN/ES, claro/oscuro y 375/1440 px. **Después mira las capturas** (`/tmp/diagram-audit/*.png`): el audit no juzga si el layout se lee bien. Pregúntate:
- ¿Alguna arista cruza un nodo o una placa?
- ¿Alguna etiqueta queda sobre otra línea?
- ¿El diagrama cabe a escala ~1 en escritorio?
- ¿La lectura de arriba abajo cuenta la misma historia que el texto?

## Diagnóstico rápido

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| Cajas negras vacías justo después de un deploy | Pestaña o caché con el HTML viejo pidiendo chunks borrados | Recarga forzada; no es un bug |
| CI: `diagram-layouts.json is stale` | Datos editados sin regenerar | `npm run build:diagrams` y commit del JSON |
| `container X mixes ranked and unranked` / `has no rank` | Falta `rank` en un hermano | Pon `rank` a todos los hijos de ese contenedor |
| Un contenedor cae una fila más abajo que sus vecinos | Arista entre contenedores, o con etiqueta | Regla 1/2: mueve el dato al `role` o reasigna `rank` |
| Diagrama diminuto en escritorio | `RIGHT` con muchas etapas, o demasiados nodos con el mismo `rank` | `DOWN`, y reparte `rank` en filas de ≤ 3 |
| Texto cortado con "…" | `measure.ts` no refleja el CSS | Ajusta la estimación y regenera |
| Arista que tacha la placa de un contenedor | Se perdió el z-order manual | Revisa `zIndex` en `applyLayout` y `zIndexMode` |
| Sin aristas antes de hidratar | Normal: React Flow las pinta en cliente | El audit comprueba que existan tras hidratar |

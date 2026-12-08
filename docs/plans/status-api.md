# Plan: `/api/status` — estado operacional de Landsraad en nistall.dev

## Objetivo

Mostrar en el portfolio métricas reales del homelab (SLO de 30 días, nodos, apps sincronizadas) sin exponer Prometheus, sin filtrar topología y sin que la web dependa del homelab para cargar.

## Arquitectura

```
Navegador ──► nistall.dev/api/status (Cloudflare Worker)
                    │  1. ¿hay respuesta en caché (< TTL)? → devolverla
                    │  2. si no: consultar Prometheus por el túnel
                    ▼
        Cloudflare Access (service token) ──► Cloudflare Tunnel ──► Prometheus (Landsraad)
                    │
                    ▼
        KV: último valor bueno (last-known-good) + timestamp
```

- La ruta vive en el Worker que ya sirve el sitio (revisar `wrangler.jsonc`) o en un Worker aparte con ruta `nistall.dev/api/*`.
- Prometheus **solo** es accesible por el túnel y **solo** con el service token de Access. Nada abierto a Internet.
- Credenciales (`CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET`, URL interna) como secrets del Worker, nunca en el repo.

## Reglas de seguridad

1. **Allowlist cerrada de consultas**: el endpoint no acepta parámetros. Las consultas PromQL están fijadas en el código del Worker.
2. **Solo agregados**: nada de labels con hostnames, IPs, namespaces internos ni versiones. El Worker construye el JSON de salida a mano; nunca reenvía la respuesta de Prometheus.
3. **Solo GET**, mismo origen, sin CORS abierto.
4. **Rate limiting** en Cloudflare para `/api/*`.
5. Timeout corto hacia Prometheus (~2 s). Si falla: devolver last-known-good de KV con `stale: true`.

## Consultas (punto de partida)

Ajustar nombres de job/labels a lo que exista en Landsraad.

| Campo | PromQL | Notas |
|---|---|---|
| `availability_30d` | `avg_over_time(probe_success{job="blackbox-public"}[30d])` | Probes de blackbox exporter contra los servicios que se quieran publicar como SLO |
| `nodes_ready` | `sum(kube_node_status_condition{condition="Ready",status="true"})` | kube-state-metrics |
| `nodes_total` | `count(kube_node_info)` | kube-state-metrics |
| `apps_synced` | `count(argocd_app_info{sync_status="Synced"})` | Métricas de Argo CD |
| `apps_total` | `count(argocd_app_info)` | Métricas de Argo CD |
| `apps_healthy` | `count(argocd_app_info{health_status="Healthy"})` | Métricas de Argo CD |

Definir en Landsraad, antes de publicar nada:
- **SLO objetivo** (p. ej. 99,5 % en 30 días) y qué servicios cubre. Publicar el objetivo junto al valor.
- **Error budget** = 1 − SLO; mostrar el % consumido.

## Contrato de respuesta

```json
{
  "generated_at": "2026-12-08T16:20:00Z",
  "stale": false,
  "slo": {
    "target": 0.995,
    "availability_30d": 0.9971,
    "error_budget_consumed": 0.42
  },
  "cluster": {
    "nodes_ready": 6,
    "nodes_total": 6
  },
  "gitops": {
    "apps_synced": 31,
    "apps_healthy": 31,
    "apps_total": 31
  },
  "links": {
    "postmortems": "/case-studies/landsraad#postmortems"
  }
}
```

Cabeceras: `Cache-Control: public, max-age=60, stale-while-revalidate=300`.

## Caché y degradación

- TTL de caché en el edge: 60–300 s. Prometheus recibe como mucho unas pocas peticiones por minuto.
- Cada respuesta buena se guarda en KV como last-known-good.
- Si Prometheus o el túnel fallan: responder 200 con el último valor y `stale: true`. Si no hay nada en KV: 503 con `{"stale": true, "generated_at": null}`.

## Frontend

- Isla pequeña (sin React; JS vanilla o componente Astro con script) en la franja de estado.
- El HTML estático reserva el espacio y muestra "—" hasta recibir datos (sin layout shift).
- Si `stale: true`: mostrar "datos de hace X" en tono neutro, sin rojo.
- Colores semánticos solo en función del error budget (no de un fallo puntual).

## Fuera de alcance (por ahora)

- Gráficas de series temporales en la web.
- Estado por servicio individual.
- Embeds de Grafana.

## Checklist de puesta en marcha

- [ ] Probes de blackbox para los servicios que cubre el SLO.
- [ ] SLO y error budget definidos y documentados en Landsraad.
- [ ] Hostname de túnel para Prometheus + aplicación de Access con service token.
- [ ] Secrets en el Worker.
- [ ] Worker con allowlist, caché, KV y timeout.
- [ ] Rate limiting en `/api/*`.
- [ ] Prueba: tumbar el túnel y verificar que la web sigue cargando con `stale: true`.

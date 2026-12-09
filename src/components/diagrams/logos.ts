// Monochrome SVG path lookup for simple-icons slugs used by Landsraad diagrams.
// Each entry: { path: string (single SVG path d), viewBox: "0 0 24 24" }.
// Rendered in var(--color-muted-foreground) so the diagram stays Atlantic
// (no rainbow of brand colors).

import {
  siCloudflare, siKubernetes, siDocker, siJellyfin, siOllama, siNvidia,
  siTailscale, siRaspberrypi, siNginx, siNginxproxymanager, siGitea, siArgo,
  siAnsible, siLinux, siGrafana, siPrometheus, siTruenas, siPihole,
  siTraefikproxy, siOpenmediavault, siVictoriametrics, siLetsencrypt,
  siGooglechrome, siNtfy, siFiles,
} from 'simple-icons';

export const LOGOS: Record<string, string> = {
  cloudflare:        siCloudflare.path,
  kubernetes:        siKubernetes.path,
  docker:            siDocker.path,
  jellyfin:          siJellyfin.path,
  ollama:            siOllama.path,
  nvidia:            siNvidia.path,
  tailscale:         siTailscale.path,
  raspberrypi:       siRaspberrypi.path,
  nginx:             siNginx.path,
  nginxproxymanager: siNginxproxymanager.path,
  gitea:             siGitea.path,
  argo:              siArgo.path,
  ansible:           siAnsible.path,
  linux:             siLinux.path,
  grafana:           siGrafana.path,
  prometheus:        siPrometheus.path,
  truenas:           siTruenas.path,
  pihole:            siPihole.path,
  traefikproxy:      siTraefikproxy.path,
  openmediavault:    siOpenmediavault.path,
  victoriametrics:   siVictoriametrics.path,
  letsencrypt:       siLetsencrypt.path,
  googlechrome:      siGooglechrome.path,
  ntfy:              siNtfy.path,
  files:             siFiles.path,
};

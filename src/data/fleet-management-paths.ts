// Content for the ManagementPathToggle component.
// Two device enrolment states — WireGuard (preferred) and carrier-only (legacy).
// Both reach the same post-migration operational state; the difference is
// which management path the orchestrator uses to get there.
//
// Vocabulary follows the fleet-iot anonymisation rule: OSS/tool names are
// kept (Ansible, WireGuard), employer/client/client-product names are not.

export type PathState = 'wg' | 'carrier';
export type Lang = 'en' | 'es';

export type PathStep = { label: string; role?: string };

export type PathData = {
  tabLabel: string;
  chain: PathStep[];
  caption: string;
  narration: string;
};

export type PathCopy = {
  orchestrator: PathStep;
  commonResult: string[];
  honestyLine: string;
  placeholder: string;
  paths: Record<PathState, PathData>;
  tablistLabel: string;
  commonResultLabel: string;
  partitionLabel: string;
};

export const ORCHESTRATOR: PathStep = {
  label: 'Orchestration VM',
  role: 'Ansible · intranet · dual-path aware',
};

export const COMMON_RESULT: string[] = [
  'WireGuard',
  'Fleet application stack',
  'Observability platform',
];

export const HONESTY_LINE =
  'Path selection is declared per host in the Ansible inventory, not detected at runtime.';

export const PLACEHOLDER =
  "Select the device's enrolment state to see its management path.";

export const PATH_DATA: Record<PathState, PathData> = {
  wg: {
    tabLabel: 'Enrolled in WireGuard',
    chain: [
      { label: 'WireGuard endpoint', role: 'VPN tunnel · preferred path' },
    ],
    caption: 'WireGuard management path active',
    narration:
      'The device is already enrolled in WireGuard. The orchestrator reaches it over the VPN tunnel declared in the inventory.',
  },
  carrier: {
    tabLabel: 'Mobile only',
    chain: [
      { label: 'Mobile-managed private network', role: 'static IP · legacy path' },
      { label: 'Mobile NAT gateway', role: 'NAT to endpoint' },
      { label: 'Mobile endpoint', role: 'Ubuntu · fleet runtime' },
    ],
    caption: 'Mobile-network management path active',
    narration:
      'The device is not yet enrolled in WireGuard. The orchestrator reaches it through the mobile-managed private IP declared in the inventory.',
  },
};

// ─── Spanish copy ──────────────────────────────────────────────────────────
// Technical identifiers (WireGuard, Ansible, Ubuntu, NAT, VPN) stay verbatim.

const ORCHESTRATOR_ES: PathStep = {
  label: 'VM orquestadora',
  role: 'Ansible · intranet · dos rutas',
};

const COMMON_RESULT_ES: string[] = [
  'WireGuard',
  'Stack de la flota',
  'Plataforma de observabilidad',
];

const HONESTY_LINE_ES =
  'La ruta se declara por host en el inventario de Ansible, no se detecta en runtime.';

const PLACEHOLDER_ES =
  'Selecciona el estado de enrolamiento del equipo para ver su ruta de gestión.';

const PATH_DATA_ES: Record<PathState, PathData> = {
  wg: {
    tabLabel: 'Enrolado en WireGuard',
    chain: [
      { label: 'Endpoint WireGuard', role: 'túnel VPN · ruta preferente' },
    ],
    caption: 'Ruta de gestión WireGuard activa',
    narration:
      'El equipo ya está enrolado en WireGuard. La orquestadora llega a él por el túnel VPN declarado en el inventario.',
  },
  carrier: {
    tabLabel: 'Solo móvil',
    chain: [
      { label: 'Red privada móvil gestionada', role: 'IP fija · ruta legacy' },
      { label: 'Gateway NAT móvil', role: 'NAT al terminal' },
      { label: 'Terminal móvil', role: 'Ubuntu · flota' },
    ],
    caption: 'Ruta de gestión por red móvil activa',
    narration:
      'El equipo todavía no está enrolado en WireGuard. La orquestadora llega a él por la IP privada de la red móvil declarada en el inventario.',
  },
};

export const COPY: Record<Lang, PathCopy> = {
  en: {
    orchestrator: ORCHESTRATOR,
    commonResult: COMMON_RESULT,
    honestyLine: HONESTY_LINE,
    placeholder: PLACEHOLDER,
    paths: PATH_DATA,
    tablistLabel: 'Device enrolment state',
    commonResultLabel: 'Common result',
    partitionLabel: 'Partition layout',
  },
  es: {
    orchestrator: ORCHESTRATOR_ES,
    commonResult: COMMON_RESULT_ES,
    honestyLine: HONESTY_LINE_ES,
    placeholder: PLACEHOLDER_ES,
    paths: PATH_DATA_ES,
    tablistLabel: 'Estado de enrolamiento del equipo',
    commonResultLabel: 'Resultado común',
    partitionLabel: 'Esquema de particiones',
  },
};

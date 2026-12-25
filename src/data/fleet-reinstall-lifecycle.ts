// Endpoint reinstall lifecycle for the fleet-iot case study.
// One pre-flight gate forks into:
//   pass → ISO staging → Partition staging → GRUB reconfig →
//          Unattended install → First-boot oneshot → Service reintegration →
//          operational state chips
//   fail → Excluded from destructive operation (safety outcome).
//
// Anonymisation discipline for D3 is stricter than D1/D2: no Zabbix,
// no GitLab, no vendor names. Only OSS / protocol vocabulary is allowed:
// Ansible, rsync, SSH, GRUB, subiquity, autoinstall, systemd, ESP, UEFI,
// Secure Boot, WireGuard, Ubuntu.

export type Branch = 'pass' | 'fail';
export type Lang = 'en' | 'es';

export type LifecycleStep = {
  id: string;
  index: string;  // "1", "2" … "7" or "X"
  label: string;
  sub: string;
  description: string[];
};

export const GATE: LifecycleStep = {
  id: 'gate',
  index: '1',
  label: 'Pre-flight gate',
  sub: 'Hardware & state eligibility checks',
  description: [
    'Partition layout and filesystem health.',
    'OS and kernel baseline.',
    'Network & VPN interfaces.',
    'Memory headroom.',
    'Firmware boot mode.',
    'UEFI boot entries.',
  ],
};

export const EXCLUDED: LifecycleStep = {
  id: 'excluded',
  index: 'X',
  label: 'Excluded from destructive operation',
  sub: 'Safety outcome',
  description: [
    'Devices with risk factors (disk errors, low memory, unsupported boot) are not migrated.',
    'Reported for manual review.',
    'No destructive action is taken.',
  ],
};

export const PASS_STEPS: LifecycleStep[] = [
  {
    id: 'iso-staging',
    index: '2',
    label: 'ISO staging',
    sub: 'Nightly push, bandwidth-capped',
    description: [
      'rsync for incremental file sync.',
      'Serial batching per fleet segment.',
      'Max-failure-percentage per batch.',
      'Nightly window to preserve daytime bandwidth.',
    ],
  },
  {
    id: 'partition-staging',
    index: '3',
    label: 'Partition staging',
    sub: 'Local install medium, identity preserved',
    description: [
      'Reusable partition reformatted to hold the custom ISO and device configuration.',
      'Identity (keys, host state) copied aside before any destructive step.',
    ],
  },
  {
    id: 'grub-reconfig',
    index: '4',
    label: 'GRUB reconfig',
    sub: 'One-shot boot entry; supports both firmware boot modes',
    description: [
      'Unsigned firmware mode: GRUB loopback to the ISO on the local partition.',
      'Signed firmware mode: shim + GRUB + kernel + initrd from the ESP, ISO written raw.',
      'One-shot flag so the device returns to normal boot after install.',
    ],
  },
  {
    id: 'install',
    index: '5',
    label: 'Unattended install',
    sub: 'subiquity autoinstall with preserved config',
    description: [
      'Autoinstall receives the staged configuration.',
      'The staging partition is marked as preserve so the installer does not touch it.',
    ],
  },
  {
    id: 'first-boot',
    index: '6',
    label: 'First-boot oneshot',
    sub: 'systemd unit; idempotent via sentinel files',
    description: [
      'Not cloud-init, not pull-mode — a single oneshot owned by the migration.',
      'Sentinel files make reruns safe.',
      'Dispatches a forensic capture and the on-screen progress script in background.',
    ],
  },
  {
    id: 'reintegration',
    index: '7',
    label: 'Service reintegration',
    sub: 'VPN, runtime, observability come back automatically',
    description: [
      'WireGuard tunnel re-established from preserved identity.',
      'Fleet application stack restarted.',
      'Registration with the observability platform closes the loop.',
    ],
  },
];

export const OPERATIONAL_STATE: string[] = [
  'Ubuntu 24.04',
  'WireGuard',
  'Fleet application stack',
  'Observability platform',
];

export const HONESTY_LINES: string[] = [
  'The pre-flight gate is the only point at which a device is excluded. Everything after it is committed.',
  'Dual firmware-boot support (both modes) was non-optional — both patterns were observed in the fleet.',
];

// Lookup used by the popover.
export const ALL_STEPS: LifecycleStep[] = [GATE, EXCLUDED, ...PASS_STEPS];

// ─── Spanish copy ──────────────────────────────────────────────────────────
// Technical identifiers (GRUB, subiquity, systemd, WireGuard, rsync, SSH,
// autoinstall, ESP, UEFI, cloud-init) stay verbatim.

const GATE_ES: LifecycleStep = {
  id: 'gate',
  index: '1',
  label: 'Gate de pre-flight',
  sub: 'Elegibilidad de hardware y estado',
  description: [
    'Esquema de particiones y salud del sistema de ficheros.',
    'Línea base del SO y del kernel.',
    'Interfaces de red y de VPN.',
    'Margen de memoria.',
    'Modo de arranque del firmware.',
    'Entradas de arranque UEFI.',
  ],
};

const EXCLUDED_ES: LifecycleStep = {
  id: 'excluded',
  index: 'X',
  label: 'Excluido de la operación destructiva',
  sub: 'Salida segura',
  description: [
    'Los equipos con factores de riesgo (errores de disco, poca memoria, arranque no soportado) no se migran.',
    'Se reportan para revisión manual.',
    'No se ejecuta ninguna acción destructiva.',
  ],
};

const PASS_STEPS_ES: LifecycleStep[] = [
  {
    id: 'iso-staging',
    index: '2',
    label: 'Staging de la ISO',
    sub: 'Envío nocturno con ancho de banda limitado',
    description: [
      'rsync para sincronización incremental de ficheros.',
      'Lotes en serie por segmento de la flota.',
      'Máximo de fallos por lote.',
      'Ventana nocturna para preservar el ancho de banda de día.',
    ],
  },
  {
    id: 'partition-staging',
    index: '3',
    label: 'Staging de partición',
    sub: 'Medio de instalación local, identidad preservada',
    description: [
      'Se reformatea una partición reutilizable para alojar la ISO y la configuración del equipo.',
      'La identidad (claves, estado del host) se copia aparte antes de cualquier paso destructivo.',
    ],
  },
  {
    id: 'grub-reconfig',
    index: '4',
    label: 'Reconfiguración de GRUB',
    sub: 'Entrada de arranque de una vez; soporta los dos modos de firmware',
    description: [
      'Firmware sin firma: loopback de GRUB a la ISO en la partición local.',
      'Firmware con firma: shim + GRUB + kernel + initrd desde la ESP, ISO escrita en bruto.',
      'Flag de un solo arranque para que el equipo vuelva al arranque normal tras la instalación.',
    ],
  },
  {
    id: 'install',
    index: '5',
    label: 'Instalación desatendida',
    sub: 'autoinstall de subiquity con configuración preservada',
    description: [
      'Autoinstall recibe la configuración preparada en el staging.',
      'La partición de staging se marca como preserve para que el instalador no la toque.',
    ],
  },
  {
    id: 'first-boot',
    index: '6',
    label: 'Oneshot de primer arranque',
    sub: 'unit de systemd; idempotente mediante ficheros centinela',
    description: [
      'No es cloud-init, no es pull-mode — un único oneshot que pertenece a la migración.',
      'Los ficheros centinela hacen seguras las re-ejecuciones.',
      'Dispara una captura forense y el script de progreso en pantalla en background.',
    ],
  },
  {
    id: 'reintegration',
    index: '7',
    label: 'Reintegración de servicios',
    sub: 'VPN, runtime y observabilidad vuelven automáticamente',
    description: [
      'Se restablece el túnel WireGuard a partir de la identidad preservada.',
      'Se reinicia el stack de la aplicación de flota.',
      'El registro con la plataforma de observabilidad cierra el ciclo.',
    ],
  },
];

const OPERATIONAL_STATE_ES: string[] = [
  'Ubuntu 24.04',
  'WireGuard',
  'Stack de la flota',
  'Plataforma de observabilidad',
];

const HONESTY_LINES_ES: string[] = [
  'El gate de pre-flight es el único punto en el que un equipo queda excluido. Todo lo que viene después se ejecuta.',
  'El soporte de los dos modos de firmware no era opcional — en la flota se observaron ambos patrones.',
];

const ALL_STEPS_ES: LifecycleStep[] = [GATE_ES, EXCLUDED_ES, ...PASS_STEPS_ES];

export type LifecycleCopy = {
  gate: LifecycleStep;
  excluded: LifecycleStep;
  passSteps: LifecycleStep[];
  operationalState: string[];
  honestyLines: string[];
  allSteps: LifecycleStep[];
  operationalStateLabel: string;
  failEdgeLabel: string;
  passEdgeLabel: string;
  closeLabel: string;
};

export const COPY: Record<Lang, LifecycleCopy> = {
  en: {
    gate: GATE,
    excluded: EXCLUDED,
    passSteps: PASS_STEPS,
    operationalState: OPERATIONAL_STATE,
    honestyLines: HONESTY_LINES,
    allSteps: ALL_STEPS,
    operationalStateLabel: 'Operational state',
    failEdgeLabel: 'fail',
    passEdgeLabel: 'pass',
    closeLabel: 'Close',
  },
  es: {
    gate: GATE_ES,
    excluded: EXCLUDED_ES,
    passSteps: PASS_STEPS_ES,
    operationalState: OPERATIONAL_STATE_ES,
    honestyLines: HONESTY_LINES_ES,
    allSteps: ALL_STEPS_ES,
    operationalStateLabel: 'Estado operativo',
    failEdgeLabel: 'fallo',
    passEdgeLabel: 'ok',
    closeLabel: 'Cerrar',
  },
};

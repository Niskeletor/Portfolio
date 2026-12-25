// Disk partition lifecycle for the fleet-iot case study (D4).
//
// Four conceptual snapshots of the same disk across the migration.
// Representation is conceptual: partition sizes are illustrative, and
// absolute vocabulary stays anonymised (OSS + protocols only).

export type SegmentKind = 'ubuntu-old' | 'ubuntu-new' | 'upgrade' | 'upgrade-reserved';
export type Lang = 'en' | 'es';

export type DiskSegment = {
  kind: SegmentKind;
  label: string;
  widthPct: number;
};

export type PartitionStep = {
  id: string;
  index: string;      // "01" … "04"
  title: string;
  segments: DiskSegment[];
  narration: string;
};

export const STEPS: PartitionStep[] = [
  {
    id: 'original',
    index: '01',
    title: 'Original system',
    segments: [
      { kind: 'ubuntu-old', label: 'Ubuntu 20.04', widthPct: 100 },
    ],
    narration:
      'The device holds its original operating system and configuration.',
  },
  {
    id: 'staging',
    index: '02',
    title: 'Installation staging',
    segments: [
      { kind: 'ubuntu-old', label: 'Ubuntu 20.04',          widthPct: 70 },
      { kind: 'upgrade',    label: 'UPGRADE (ISO + config)', widthPct: 30 },
    ],
    narration:
      'A reusable partition is reformatted to hold the custom ISO and the device’s own configuration, so the installer can run locally without external media.',
  },
  {
    id: 'install',
    index: '03',
    title: 'Unattended installation',
    segments: [
      { kind: 'ubuntu-new', label: 'Ubuntu 24.04',         widthPct: 70 },
      { kind: 'upgrade',    label: 'UPGRADE (preserved)',  widthPct: 30 },
    ],
    narration:
      'GRUB boots the local installer. The operating system is replaced while the UPGRADE partition is marked as preserved so the installer does not touch it.',
  },
  {
    id: 'final',
    index: '04',
    title: 'Final storage layout',
    segments: [
      { kind: 'ubuntu-new',       label: 'Ubuntu 24.04',        widthPct: 70 },
      { kind: 'upgrade-reserved', label: 'UPGRADE (reserved)',  widthPct: 30 },
    ],
    narration:
      'The UPGRADE partition stays allocated. It is reserved for the fleet application stack to reuse in subsequent over-the-air operations, not released.',
  },
];

export const HONESTY_LINES: string[] = [
  'Representation is conceptual. Partition sizes are illustrative.',
  'Signed firmware mode: the UPGRADE partition splits — the ISO is written raw to the disk partition and bootable artifacts live in the ESP. The data model is otherwise identical to the diagram above.',
];

// ─── Spanish copy ──────────────────────────────────────────────────────────
// Technical identifiers (GRUB, ESP, Ubuntu, UPGRADE, UEFI) stay verbatim.

const STEPS_ES: PartitionStep[] = [
  {
    id: 'original',
    index: '01',
    title: 'Sistema original',
    segments: [
      { kind: 'ubuntu-old', label: 'Ubuntu 20.04', widthPct: 100 },
    ],
    narration:
      'El equipo mantiene su sistema operativo y configuración originales.',
  },
  {
    id: 'staging',
    index: '02',
    title: 'Staging de la instalación',
    segments: [
      { kind: 'ubuntu-old', label: 'Ubuntu 20.04',          widthPct: 70 },
      { kind: 'upgrade',    label: 'UPGRADE (ISO + config)', widthPct: 30 },
    ],
    narration:
      'Se reformatea una partición reutilizable para alojar la ISO y la propia configuración del equipo, de modo que el instalador pueda ejecutarse localmente sin medios externos.',
  },
  {
    id: 'install',
    index: '03',
    title: 'Instalación desatendida',
    segments: [
      { kind: 'ubuntu-new', label: 'Ubuntu 24.04',         widthPct: 70 },
      { kind: 'upgrade',    label: 'UPGRADE (preservada)', widthPct: 30 },
    ],
    narration:
      'GRUB arranca el instalador local. El sistema operativo se reemplaza mientras la partición UPGRADE se marca como preservada para que el instalador no la toque.',
  },
  {
    id: 'final',
    index: '04',
    title: 'Esquema final de almacenamiento',
    segments: [
      { kind: 'ubuntu-new',       label: 'Ubuntu 24.04',        widthPct: 70 },
      { kind: 'upgrade-reserved', label: 'UPGRADE (reservada)', widthPct: 30 },
    ],
    narration:
      'La partición UPGRADE queda asignada. Se reserva para que el stack de la aplicación de flota la reutilice en futuras operaciones over-the-air, en vez de liberarse.',
  },
];

const HONESTY_LINES_ES: string[] = [
  'La representación es conceptual. Los tamaños de las particiones son ilustrativos.',
  'Modo de firmware firmado: la partición UPGRADE se divide — la ISO se escribe en bruto en la partición del disco y los artefactos de arranque viven en la ESP. El modelo de datos es por lo demás idéntico al del diagrama anterior.',
];

export type PartitionCopy = {
  steps: PartitionStep[];
  honestyLines: string[];
  tablistLabel: string;
  stepCounter: (i: number, n: number) => string;
  partitionLayoutLabel: string;
  previousLabel: string;
  nextLabel: string;
  previousAriaLabel: string;
  nextAriaLabel: string;
};

export const COPY: Record<Lang, PartitionCopy> = {
  en: {
    steps: STEPS,
    honestyLines: HONESTY_LINES,
    tablistLabel: 'Migration step',
    stepCounter: (i, n) => `Step ${i} / ${n}`,
    partitionLayoutLabel: 'Partition layout',
    previousLabel: '← Previous',
    nextLabel: 'Next →',
    previousAriaLabel: 'Previous step',
    nextAriaLabel: 'Next step',
  },
  es: {
    steps: STEPS_ES,
    honestyLines: HONESTY_LINES_ES,
    tablistLabel: 'Paso de la migración',
    stepCounter: (i, n) => `Paso ${i} / ${n}`,
    partitionLayoutLabel: 'Esquema de particiones',
    previousLabel: '← Anterior',
    nextLabel: 'Siguiente →',
    previousAriaLabel: 'Paso anterior',
    nextAriaLabel: 'Paso siguiente',
  },
};

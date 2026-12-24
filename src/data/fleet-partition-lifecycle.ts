// Disk partition lifecycle for the fleet-iot case study (D2).
//
// Three snapshots of the same disk, rendered as three stacked bars,
// always visible. Bilingual: the component picks EN or ES via `lang`.
// Sizes are illustrative. No client-identifying vocabulary.

export type Lang = 'en' | 'es';

export type SegmentKind = 'ubuntu-old' | 'ubuntu-new' | 'upgrade';

export type DiskSegment = {
  kind: SegmentKind;
  labelEn: string;
  labelEs: string;
  widthPct: number;
};

export type PartitionSnapshot = {
  id: string;
  titleEn: string;
  titleEs: string;
  segments: DiskSegment[];
};

export const SNAPSHOTS: PartitionSnapshot[] = [
  {
    id: 'before',
    titleEn: 'Before',
    titleEs: 'Antes',
    segments: [
      { kind: 'ubuntu-old', labelEn: 'Ubuntu 20.04', labelEs: 'Ubuntu 20.04', widthPct: 100 },
    ],
  },
  {
    id: 'staged',
    titleEn: 'Prepared',
    titleEs: 'Preparado',
    segments: [
      { kind: 'ubuntu-old', labelEn: 'Ubuntu 20.04',          labelEs: 'Ubuntu 20.04',           widthPct: 70 },
      { kind: 'upgrade',    labelEn: 'Image and identity',    labelEs: 'Imagen e identidad',     widthPct: 30 },
    ],
  },
  {
    id: 'after',
    titleEn: 'After',
    titleEs: 'Después',
    segments: [
      { kind: 'ubuntu-new', labelEn: 'Ubuntu 24.04',          labelEs: 'Ubuntu 24.04',           widthPct: 70 },
      { kind: 'upgrade',    labelEn: 'Preserved partition',   labelEs: 'Partición conservada',   widthPct: 30 },
    ],
  },
];

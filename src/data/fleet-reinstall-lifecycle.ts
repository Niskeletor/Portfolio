// Endpoint reinstall lifecycle for the fleet-iot case study.
// One pre-flight check forks into:
//   suitable  → copy image → save identity → prepare partition
//               └─ cut line: no way back from here ─┘
//               boot once · install offline → restore identity → back in monitoring
//   not suitable → left alone (safety outcome).
//
// Data is bilingual: the component picks EN or ES from its `lang` prop.
// Anonymisation: no script names, no image versions, no rsync options,
// no boot-tooling specifics.

export type Lang = 'en' | 'es';

export type LifecycleStep = {
  id: string;
  index: string;  // "1" … "7" or "X"
  labelEn: string;
  labelEs: string;
};

export const GATE: LifecycleStep = {
  id: 'gate',
  index: '1',
  labelEn: 'Suitable? Disk, memory, boot and network',
  labelEs: '¿Es apto? Disco, memoria, arranque y red',
};

export const EXCLUDED: LifecycleStep = {
  id: 'excluded',
  index: 'X',
  labelEn: 'Left alone',
  labelEs: 'No se toca',
};

// Steps 2 → 7. The cut line sits visually between step 4 and step 5.
export const PASS_STEPS: LifecycleStep[] = [
  { id: 'copy-image',      index: '2', labelEn: 'Copy the image in advance',        labelEs: 'Copiar la imagen por adelantado' },
  { id: 'save-identity',   index: '3', labelEn: 'Save the identity',                labelEs: 'Guardar la identidad' },
  { id: 'prepare-part',    index: '4', labelEn: 'Prepare the partition',            labelEs: 'Preparar la partición' },
  { id: 'install',         index: '5', labelEn: 'Boot once and install offline',    labelEs: 'Arrancar una vez e instalar sin internet' },
  { id: 'restore-identity', index: '6', labelEn: 'Restore the identity',            labelEs: 'Recuperar la identidad' },
  { id: 'monitoring',      index: '7', labelEn: 'Back in monitoring',               labelEs: 'Volver a la monitorización' },
];

// The index in PASS_STEPS where the cut line is drawn ABOVE the step.
// Step 5 (index 3) is the first irreversible step; the line sits above it.
export const CUT_AT_INDEX = 3;

export const CUT_LINE = {
  en: 'No way back from here',
  es: 'A partir de aquí no hay vuelta atrás',
};

export const BRANCH_LABEL = {
  en: 'No',
  es: 'No',
};

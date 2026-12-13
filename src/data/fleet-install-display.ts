// On-screen behaviour during migration (D5).
//
// Two static panels compared side by side:
//   STANDARD  — what the device would show without customisation
//               (installer console output on the physical display).
//   BRANDED   — what the device actually shows during migration
//               (operator-branded progress screen; logo is a neutral
//                placeholder in this mock).
//
// Logo safety: the placeholder is a labelled outline. No resemblance to
// any real brand. "Company Logo" phrasing is forbidden (reads as a
// template default).

export const STANDARD_LINES: string[] = [
  '[ OK ] Starting installer',
  'Loading configuration...',
  'Restoring network settings',
  'Host: [REDACTED]',
  'Key: [REDACTED]',
  'Running provisioning...',
];

export const STANDARD_ARIA =
  'Mock-up of standard Ubuntu installer console output on a physical display.';

export const STANDARD_CAPTION =
  'What would be visible without customisation.';

export const BRANDED_ARIA =
  'Mock-up of the operator-branded progress screen shown on the device during migration.';

export const BRANDED_CAPTION =
  'What the device actually shows during migration.';

export const LOGO_PLACEHOLDER = 'OPERATOR LOGO';

export const PROGRESS_PERCENT = 65;
export const PROGRESS_LABEL = `System maintenance · ${PROGRESS_PERCENT}%`;

export const NARRATION: string[] = [
  "A themed Plymouth splash covers the boot phase, and a full-screen progress indicator takes over the console during first-boot, so the device's physical display never shows installer internals.",
  'An incident where venue staff reset devices during a black-screen boot phase prompted the on-screen progress indicator. It also removes the risk of passers-by seeing fragments of host identity or configuration.',
  'This treatment reduces visual exposure only. Secrets at rest — disk, logs, permissions — are protected separately.',
];

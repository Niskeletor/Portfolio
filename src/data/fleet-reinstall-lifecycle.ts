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

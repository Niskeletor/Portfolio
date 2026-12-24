// Content for the ManagementPathToggle component.
// Two device enrolment states — WireGuard (preferred) and carrier-only (legacy).
// Both reach the same post-migration operational state; the difference is
// which management path the orchestrator uses to get there.
//
// Vocabulary follows the fleet-iot anonymisation rule: OSS/tool names are
// kept (Ansible, WireGuard), employer/client/client-product names are not.

export type PathState = 'wg' | 'carrier';

export type PathStep = { label: string; role?: string };

export type PathData = {
  tabLabel: string;
  chain: PathStep[];
  caption: string;
  narration: string;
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

import { createModuleManifest } from '../moduleFactory'

export const gateOutModule = createModuleManifest({
  name: 'Gate Out',
  path: '/gate-out',
  permissions: ['gate-out.view', 'gate-out.approve'],
  realtime: true,
  integrations: ['Invoice Validation', 'E-Seal', 'Security Verification'],
})

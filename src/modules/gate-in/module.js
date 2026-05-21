import { createModuleManifest } from '../moduleFactory'

export const gateInModule = createModuleManifest({
  name: 'Gate In',
  path: '/gate-in',
  permissions: ['gate-in.view', 'gate-in.create', 'gate-in.approve'],
  realtime: true,
  integrations: ['OCR', 'RFID', 'Weigh Bridge', 'Camera'],
})

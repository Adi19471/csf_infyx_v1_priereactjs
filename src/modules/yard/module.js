import { createModuleManifest } from '../moduleFactory'

export const yardModule = createModuleManifest({
  name: 'Yard Management',
  path: '/yard',
  permissions: ['yard.view', 'yard.allocate'],
  realtime: true,
  integrations: ['Yard Map', 'Slot Sensors'],
})

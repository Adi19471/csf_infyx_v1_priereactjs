import { createModuleManifest } from '../moduleFactory'

export const vehicleModule = createModuleManifest({
  name: 'Vehicle Management',
  path: '/vehicles',
  permissions: ['vehicles.view', 'vehicles.manage'],
  realtime: true,
  integrations: ['GPS', 'Blacklist API'],
})

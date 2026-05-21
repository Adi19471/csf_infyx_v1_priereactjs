import { createModuleManifest } from '../moduleFactory'

export const containerModule = createModuleManifest({
  name: 'Container Management',
  path: '/containers',
  permissions: ['containers.view', 'containers.update'],
  realtime: true,
  integrations: ['IoT Devices', 'Yard Positioning'],
})

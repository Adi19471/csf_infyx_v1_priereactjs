import { createModuleManifest } from '../moduleFactory'

export const dashboardModule = createModuleManifest({
  name: 'Dashboard',
  path: '/dashboard',
  permissions: ['dashboard.view'],
  realtime: true,
  integrations: ['Live KPI', 'Activity Stream'],
})

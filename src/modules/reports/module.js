import { createModuleManifest } from '../moduleFactory'

export const reportsModule = createModuleManifest({
  name: 'Reports',
  path: '/reports',
  permissions: ['reports.view', 'reports.export'],
  integrations: ['Excel Export', 'PDF Export'],
})

import { createModuleManifest } from '../moduleFactory'

export const adminModule = createModuleManifest({
  name: 'Admin',
  path: '/users',
  permissions: ['admin.view', 'admin.manage'],
  integrations: ['Audit Logs', 'Theme Configuration'],
})

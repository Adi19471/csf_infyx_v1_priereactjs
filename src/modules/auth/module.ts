import { createModuleManifest } from '../moduleFactory'

export const authModule = createModuleManifest({
  name: 'Authentication',
  path: '/login',
  permissions: ['public'],
  integrations: ['SSO', 'JWT', 'Refresh Tokens'],
})

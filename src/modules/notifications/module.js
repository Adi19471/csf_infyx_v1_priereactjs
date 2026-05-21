import { createModuleManifest } from '../moduleFactory'

export const notificationsModule = createModuleManifest({
  name: 'Notifications',
  path: '/notifications',
  permissions: ['notifications.view'],
  realtime: true,
  integrations: ['SMS', 'Email', 'WhatsApp', 'WebSocket'],
})

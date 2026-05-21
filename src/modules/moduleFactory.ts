export const createModuleManifest = ({ name, path, permissions, realtime = false, integrations = [] }) => ({
  name,
  path,
  permissions,
  realtime,
  integrations,
  performance: ['lazy-loaded route', 'React Query cache', 'request cancellation', 'virtualized tables'],
})

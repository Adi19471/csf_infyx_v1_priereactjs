export const canAccess = (user, permission) => {
  if (!permission) return true
  if (!user) return false
  return user.permissions?.includes('*') || user.permissions?.includes(permission)
}

export const routePermissions = {
  '/users': 'users.view',
  '/roles': 'roles.view',
  '/permissions': 'permissions.view',
  '/reports': 'reports.view',
  '/audit-logs': 'audit.view',
  '/finance': 'finance.view',
}

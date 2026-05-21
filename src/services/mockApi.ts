import { auditLogs, chartSeries, currentUser, notifications, permissions, reports, roles, transactions, users } from '../data/mockData'

const delay = (payload, ms = 350) => new Promise((resolve) => setTimeout(() => resolve(payload), ms))

export const mockApi = {
  login: async ({ email }) =>
    delay({
      user: { ...currentUser, email: email || currentUser.email },
      token: 'mock.jwt.access.token',
      refreshToken: 'mock.jwt.refresh.token',
      expiresAt: Date.now() + 1000 * 60 * 45,
    }),
  dashboard: async () => delay({ transactions, notifications, chartSeries }),
  users: async () => delay(users),
  roles: async () => delay(roles),
  permissions: async () => delay(permissions),
  reports: async () => delay(reports),
  auditLogs: async () => delay(auditLogs),
}

import { apiClient } from '../../../services/apiClient'
import { roles, users } from '../../../data/mockData'

export const adminService = {
  users: (params) => apiClient.get('/users', { params }),
  roles: (params) => apiClient.get('/roles', { params }),
  mockUsers: () => users,
  mockRoles: () => roles,
}

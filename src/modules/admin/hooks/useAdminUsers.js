import { useQuery } from '@tanstack/react-query'
import { adminService } from '../services/adminService'

export const useAdminUsers = () => useQuery({ queryKey: ['admin-users'], queryFn: async () => adminService.mockUsers() })

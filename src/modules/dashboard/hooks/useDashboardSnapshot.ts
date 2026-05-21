import { useQuery } from '@tanstack/react-query'
import { dashboardService } from '../services/dashboardService'

export const useDashboardSnapshot = () => useQuery({ queryKey: ['dashboard-snapshot'], queryFn: dashboardService.liveSnapshot })
